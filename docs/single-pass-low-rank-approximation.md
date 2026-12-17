# 단일 통과 저계수 근사

# 개요

**단일 통과 저계수 근사(single-pass low-rank approximation)** 는 행렬을 한 번만 읽으면서 무작위 행렬을 곱한 결과 두 개만 저장하고, 읽기가 끝난 뒤 그 두 결과로 계수가 낮은 근사를 만드는 방법이다. 센서 천 개의 측정값이 시간마다 더해지는 행렬은 끝까지 쌓이기 전에는 완성되지 않고, 다 쌓인 뒤에는 저장할 곳이 없어 다시 읽을 수 없다. [무작위 특이값 분해](randomized-svd.md)는 행렬을 두 번 읽어야 하므로 이 경우에 쓸 수 없다. 단일 통과 근사는 두 번째 읽기에서 얻던 값을 처음에 함께 저장한 둘째 스케치에서 최소제곱으로 되살린다.

# 직관

$A=\mathrm{diag}(3,1,1/2)$ 의 계수 $1$ 근사를 구한다. 무작위 특이값 분해는 벡터 $\omega=(1,1,1)$ 을 곱한 $y=A\omega=(3,1,1/2)$ 의 단위벡터 $q=y/\vert y\vert$ 로 방향을 잡고, 행렬을 한 번 더 읽어 $q^{\mathsf T}A$ 를 계산한 뒤 $qq^{\mathsf T}A$ 를 근사로 쓴다. 오차의 성분 제곱합은 $2.244$ 다.

행렬을 한 번만 읽을 수 있으면 $q$ 를 알기 전에 $q^{\mathsf T}A$ 를 계산할 수 없다. 대신 처음 읽을 때 $y$ 와 함께 다른 무작위 행렬 $\Psi$ 를 곱한 결과도 저장한다. 다음 두 행렬 $\Psi$ 와 $W=\Psi A$ 를 둔다.

$$
\begin{gathered}
\Psi=\begin{pmatrix}1&0&1\cr 0&1&-1\end{pmatrix}\cr
W=\begin{pmatrix}3&0&1/2\cr 0&1&-1/2\end{pmatrix}
\end{gathered}
$$

근사가 $A\approx qx^{\mathsf T}$ 꼴이면 $W\approx(\Psi q)x^{\mathsf T}$ 이다. $\Psi q=(3.5,0.5)/\vert y\vert$ 는 이미 아는 벡터이므로, 이 식을 최소제곱으로 풀어 $x$ 를 얻는다. 결과의 오차 성분 제곱합은 $2.386$ 이고, 두 번 읽은 근사의 $2.244$ 보다 조금 크다. 계수 $1$ 인 행렬로 낼 수 있는 가장 작은 값은 $1+1/4=1.25$ 다.

# 정의

$A$ 를 $m\times n$ 행렬, $k\lt\ell$ 을 정수라 한다. 성분이 독립 표준 정규분포인 $n\times k$ 행렬 $\Omega$ 와 $\ell\times m$ 행렬 $\Psi$ 를 뽑아 다음 두 **스케치(sketch)** 를 저장한다.

$$
\begin{gathered}
Y=A\Omega\cr
W=\Psi A
\end{gathered}
$$

$Y$ 를 [행렬 분해](matrix-factorizations.md)의 QR 분해(QR decomposition)로 분해해 열이 정규직교인 $m\times k$ 행렬 $Q$ 를 얻고, 다음 두 식으로 근사를 정의한다[^1].

$$
\begin{gathered}
X=(\Psi Q)^{+}W\cr
\hat A=QX
\end{gathered}
$$

$(\Psi Q)^{+}$ 는 $\ell\times k$ 행렬 $\Psi Q$ 의 의사역행렬이고, $X$ 는 $\Vert(\Psi Q)X-W\Vert_F$ 를 가장 작게 하는 $k\times n$ 행렬이다. 직관 절은 $k=1$, $\ell=2$ 이고 $\Omega=\omega$ 다.

두 스케치는 $A$ 에 대해 선형이다. $A$ 가 $A+H$ 로 바뀌면 스케치를 다음 두 식처럼 갱신하는 것으로 충분하다.

$$
\begin{gathered}
Y\leftarrow Y+H\Omega\cr
W\leftarrow W+\Psi H
\end{gathered}
$$

$H$ 가 행 하나, 성분 하나처럼 작은 갱신이면 비용도 작다. $A$ 자체는 저장하지 않는다.

# 성질

## 오차의 분해

$P=QQ^{\mathsf T}$ 로 두면 $W=\Psi PA+\Psi(I-P)A$ 이고 $(\Psi Q)^{+}\Psi Q=I$ 이므로 다음 등식이 나온다.

$$
\hat A=PA+Q(\Psi Q)^{+}\Psi(I-P)A
$$

첫 항은 두 번 읽는 무작위 특이값 분해의 근사다. $A-\hat A$ 의 두 조각 $(I-P)A$ 와 $Q(\Psi Q)^{+}\Psi(I-P)A$ 는 열공간이 서로 직교하므로 다음 등식이 성립한다.

$$
\Vert A-\hat A\Vert_F^2=\Vert(I-P)A\Vert_F^2+\Vert(\Psi Q)^{+}\Psi(I-P)A\Vert_F^2
$$

둘째 항이 한 번만 읽은 탓에 생기는 추가 오차다.

## 기대 오차 상한

$\ell\ge k+2$ 이고 $f(s,t)=s/(t-s-1)$ 이라 하면 다음 부등식이 성립한다[^1]. 합은 $j\gt\rho$ 인 모든 $j$ 에 걸친다.

$$
\mathbb E\Vert A-\hat A\Vert_F^2\le\bigl(1+f(k,\ell)\bigr)\min_{\rho\lt k-1}\bigl(1+f(\rho,k)\bigr)\sum\sigma_j^2
$$

$\sigma_j$ 는 $A$ 의 특이값이다. 증명은 $\Psi$ 가 $Q$ 와 독립이라는 데서 시작한다. $\Psi Q$ 와 $\Psi(I-P)$ 는 정규분포의 회전 불변성으로 서로 독립이다. 그래서 $Q$ 를 고정하면 둘째 항의 기댓값은 다음 값이다.

$$
\mathbb E\Vert(\Psi Q)^{+}\Vert_F^2\cdot\Vert(I-P)A\Vert_F^2=f(k,\ell)\thinspace\Vert(I-P)A\Vert_F^2
$$

남은 $\mathbb E\Vert(I-P)A\Vert_F^2$ 에 무작위 특이값 분해의 평균 오차 상한을 쓴다.

$\ell=2k+1$ 이면 $f(k,\ell)=1$ 이어서 단일 통과 근사의 기대 오차 제곱은 두 번 읽는 근사의 상한의 두 배 이하다.

## 저장량

두 스케치의 성분은 $mk+\ell n$ 개이고, $A$ 의 성분 $mn$ 개와 달리 $m+n$ 에 비례한다. 같은 저장량 안에서 $k$ 와 $\ell$ 을 나누는 방법에 따라 위 상한이 달라진다.

# 활용

- 자료 흐름. 행렬의 성분이 갱신의 합으로 도착하고 다 쌓인 행렬을 저장할 수 없을 때, 두 스케치만 갱신해 마지막에 근사를 만든다.
- 과학 계산의 압축. 편미분방정식 풀이의 시간 단계마다 나오는 해를 열로 쌓은 행렬을, 열을 저장하지 않고 스케치로만 모아 저계수로 압축한다.
- 대칭인 양의 준정부호 행렬. [무작위 Nyström 근사](randomized-nystrom-approximation.md)는 스케치 $A\Omega$ 하나로 근사를 만들므로 그 자체가 단일 통과다.
- 분산 계산. 행렬이 여러 기계에 나뉘어 있으면 기계마다 자기 조각의 스케치를 계산하고, 선형이므로 더하기만 해 전체의 스케치를 얻는다.

[^1]: J. A. Tropp, A. Yurtsever, M. Udell and V. Cevher, "Practical sketching algorithms for low-rank matrix approximation", *SIAM Journal on Matrix Analysis and Applications* 38 (2017), 1454–1485.

# 연관 문서

## 선수지식

- [무작위 특이값 분해](randomized-svd.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #probability #statistics
