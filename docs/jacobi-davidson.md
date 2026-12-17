# Jacobi–Davidson 방법

# 개요

**Jacobi–Davidson 방법(Jacobi–Davidson method)** 은 큰 행렬의 [고윳값](eigenvalues.md) 하나와 고유벡터를, 지금의 근사 고유벡터에 수직인 보정 벡터를 근사로 구해 탐색 공간에 더하는 방식으로 찾는 반복법이다. [Lanczos 반복](lanczos-iteration.md)은 탐색 공간을 행렬을 곱한 벡터로만 넓혀서, 원하는 고윳값이 다른 고윳값과 가까이 있으면 수렴이 느리다. Jacobi–Davidson 방법은 근사 고유벡터를 고유벡터로 만드는 데 필요한 보정을 방정식으로 세우고, 그 방정식을 [전처리](preconditioning.md)와 반복법으로 대강 풀어 얻은 방향을 공간에 더한다.

# 직관

다음 대칭행렬 $A$ 의 가장 큰 고윳값 $2+\sqrt3=3.732$ 를 $u=e_1$ 에서 찾는다.

$$
A=\begin{pmatrix}3&1&0\cr 1&2&1\cr 0&1&1\end{pmatrix}
$$

[Rayleigh 몫](rayleigh-quotient.md)은 $\theta=u^{\mathsf T}Au=3$ 이고 잔차는 $r=Au-\theta u=(0,1,0)$ 이다. Lanczos 반복은 공간을 $Au$ 방향으로 넓혀 $e_1$, $e_2$ 가 펼치는 평면을 만들고, 그 평면에서 Rayleigh 몫의 최댓값은 $5/2+\sqrt5/2=3.618$ 이다.

$u$ 에 더해서 고유벡터가 되는 보정 $t$ 를 $u$ 에 수직인 방향에서 찾는다. $A(u+t)=\lambda(u+t)$ 에서 $u$ 방향 성분을 지우고 모르는 $\lambda$ 를 $\theta$ 로 바꾸면, $t$ 의 둘째·셋째 성분이 다음 연립방정식을 만족한다.

$$
\begin{pmatrix}-1&1\cr 1&-2\end{pmatrix}\begin{pmatrix}t_2\cr t_3\end{pmatrix}=-\begin{pmatrix}1\cr 0\end{pmatrix}
$$

왼쪽 행렬은 $A-3I$ 에서 첫 행과 첫 열을 지운 것이다. 풀면 $t=(0,2,1)$ 이다.

$e_1$ 과 $t$ 가 펼치는 평면에서 Rayleigh 몫의 최댓값은 $3.7165$ 로, 같은 크기의 Lanczos 평면보다 참값 $3.732$ 에 가깝다. 이 평면의 최댓점을 새 $u$ 로 두고 한 번 더 보정을 더하면 $3.7321$ 이 나온다.

# 정의

## 탐색 공간과 Ritz 쌍

열이 정규직교인 $V_k$ 가 탐색 공간의 기저이면 $H_k=V_k^{\mathsf T}AV_k$ 의 고유쌍 $(\theta,y)$ 로 근사 고유쌍 $(\theta,u)$, $u=V_ky$ 를 얻는다. 이것을 **Rayleigh–Ritz 절차(Rayleigh–Ritz procedure)** 라 하고 $(\theta,u)$ 를 Ritz 쌍이라 한다. 잔차는 $r=Au-\theta u$ 이고 $u^{\mathsf T}r=0$ 이다. 직관 절의 둘째 공간은 $V_2=(e_1,(0,2,1)/\sqrt5)$ 이고, 사영한 행렬은 다음 $H_2$ 다.

$$
H_2=\begin{pmatrix}3&2/\sqrt5\cr 2/\sqrt5&13/5\end{pmatrix}
$$

$H_2$ 의 큰 고윳값이 $14/5+\sqrt{21/25}=3.7165$ 다.

## 보정 방정식

$\Vert u\Vert=1$ 인 Ritz 쌍 $(\theta,u)$ 에 대해, $t\perp u$ 인 해 $t$ 를 찾는 다음 방정식을 **보정 방정식(correction equation)** 이라 한다[^1].

$$
(I-uu^{\mathsf T})(A-\theta I)(I-uu^{\mathsf T})\thinspace t=-r
$$

$A(u+t)=\lambda(u+t)$ 를 $(A-\lambda I)t=-r+(\lambda-\theta)u$ 로 쓰고 왼쪽에서 $I-uu^{\mathsf T}$ 를 곱하면 오른쪽의 $u$ 항이 지워진다. 남은 식에서 $\lambda$ 를 $\theta$ 로 바꾼 것이 보정 방정식이다. 직관 절의 $2\times 2$ 계는 $u=e_1$ 일 때 이 식을 $e_1$ 에 수직인 좌표로 쓴 것이다.

## Jacobi–Davidson 방법

Ritz 쌍을 구하고, 보정 방정식을 근사로 풀어 얻은 $t$ 를 $V_k$ 에 직교화해 $V_{k+1}$ 의 새 열로 더하는 것을 되풀이하는 반복이 Jacobi–Davidson 방법이다[^1]. 보정 방정식은 전처리를 쓴 [MINRES](minres.md)나 [GMRES](gmres.md) 몇 걸음으로 푼다.

```javascript
function jacobiDavidson(matVec, v0, solveCorrection, tol, maxDim) {
  const V = [normalize(v0)];
  while (true) {
    const H = projectedMatrix(matVec, V);            // V^T A V
    const { theta, y } = wantedEigenpair(H);         // e.g. largest
    const u = combine(V, y);
    const r = sub(matVec(u), scale(theta, u));
    if (norm(r) < tol || V.length === maxDim) return { theta, u };
    const t = solveCorrection(u, theta, r);          // approx (I-uu^T)(A-theta I)(I-uu^T)t = -r
    V.push(normalize(orthogonalize(t, V)));
  }
}
```

# 성질

## Rayleigh 몫 반복과 비교

보정 방정식을 정확히 풀면 $u+t$ 는 $(A-\theta I)^{-1}u$ 의 상수배다[^1]. 이것은 Rayleigh 몫 반복(Rayleigh quotient iteration)의 한 걸음이다. 대칭행렬에서 Rayleigh 몫 반복은 3차로 수렴하고, Jacobi–Davidson 방법은 그 벡터를 포함하는 더 큰 공간에서 Ritz 쌍을 고르므로 적어도 같은 속도로 수렴한다. 직관 절에서 $(A-3I)^{-1}e_1=(1/2,1,1/2)$ 이고 $u+t=(1,2,1)$ 이 그 두 배다.

## Davidson 방법과 사영

**Davidson 방법(Davidson method)** 은 $A$ 의 대각 $D$ 로 $t=-(D-\theta I)^{-1}r$ 를 더한다[^2]. 대각이 지배적인 행렬에서 잘 듣지만, 근사를 $A$ 에 가깝게 할수록 나빠진다. 극단으로 $D$ 대신 $A$ 자신을 쓰면 $t=-(A-\theta I)^{-1}r=-u$ 이고 새 방향이 없다. 보정 방정식은 $t\perp u$ 를 요구하고 $A-\theta I$ 를 $u$ 의 직교여공간으로 사영해 이 정체를 없앤다.

## 근사 풀이와 수렴

보정 방정식을 정확히 풀지 않아도 탐색 공간이 이전 방향을 모두 가지고 있어 수렴한다. 보정 방정식의 잔차를 바깥 잔차 $\Vert r\Vert$ 에 비례하게 줄이면 수렴은 1차이고, 바깥 잔차가 줄수록 안쪽 허용 오차를 줄이면 수렴 차수가 올라간다[^3]. $\theta$ 가 원하는 고윳값에서 멀 때는 보정 방정식의 $\theta$ 대신 목표값 $\sigma$ 를 넣는다.

## 여러 고윳값과 재시작

수렴한 고유벡터들을 $Q$ 에 모으고 보정 방정식의 $I-uu^{\mathsf T}$ 를 $I-\tilde Q\tilde Q^{\mathsf T}$, $\tilde Q=(Q,u)$ 로 바꾸면 다음 고윳값으로 넘어간다. 탐색 공간이 정한 크기에 이르면 원하는 Ritz 벡터 몇 개만 남기고 다시 시작한다. 내부 고윳값은 Ritz 값 대신 $(A-\sigma I)^{-1}$ 의 Ritz 값에 해당하는 [조화 Ritz 값](harmonic-ritz-values.md)으로 고른다. 대칭이 아닌 행렬과 일반화 고윳값 문제 $Ax=\lambda Bx$ 에는 부분 [Schur 분해](schur-decomposition.md)를 쓰는 JDQR(Jacobi–Davidson QR)과 JDQZ(Jacobi–Davidson QZ)가 있다[^4].

# 활용

- 양자화학의 전자 구조 계산. 배치 상호작용(configuration interaction) 행렬은 크기가 수억이고 대각이 지배적이어서, 가장 작은 고윳값 몇 개를 Davidson 방법과 Jacobi–Davidson 방법으로 구한다[^2].
- 내부 고윳값. 선형 안정성 분석과 공진 주파수 계산은 스펙트럼 가운데의 고윳값을 원하고, $(A-\sigma I)^{-1}$ 을 정확히 계산할 수 없을 때 목표값 $\sigma$ 의 보정 방정식을 [불완전 LU 분해](incomplete-lu.md)로 전처리해 대강 푼다.
- 이차와 비선형 고윳값 문제. $(\lambda^2M+\lambda C+K)x=0$ 처럼 행렬이 $\lambda$ 에 따라 달라지는 문제에서도 사영과 보정 방정식을 같은 꼴로 세울 수 있어, 선형화 없이 탐색 공간을 넓힌다.

[^1]: G. L. G. Sleijpen and H. A. van der Vorst, "A Jacobi–Davidson iteration method for linear eigenvalue problems", *SIAM Journal on Matrix Analysis and Applications* 17 (1996), 401–425.

[^2]: E. R. Davidson, "The iterative calculation of a few of the lowest eigenvalues and corresponding eigenvectors of large real-symmetric matrices", *Journal of Computational Physics* 17 (1975), 87–94.

[^3]: Y. Notay, "Combination of Jacobi–Davidson and conjugate gradients for the partial symmetric eigenproblem", *Numerical Linear Algebra with Applications* 9 (2002), 21–44.

[^4]: D. R. Fokkema, G. L. G. Sleijpen, H. A. van der Vorst, "Jacobi–Davidson style QR and QZ algorithms for the reduction of matrix pencils", *SIAM Journal on Scientific Computing* 20 (1998), 94–125.

# 연관 문서

## 선수지식

- [Lanczos 반복](lanczos-iteration.md)
- [전처리](preconditioning.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
