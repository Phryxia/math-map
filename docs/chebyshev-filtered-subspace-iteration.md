# Chebyshev 거르기 부분공간 반복

# 개요

**Chebyshev 거르기 부분공간 반복(Chebyshev-filtered subspace iteration)** 은 대칭행렬의 끝 [고윳값](eigenvalues.md) 몇 개와 고유벡터를, 원하지 않는 고윳값 구간에서 작고 그 밖에서 빠르게 커지는 [Chebyshev 다항식](chebyshev-polynomials.md) $p(A)$ 를 벡터 묶음에 곱해 찾는 반복이다. [거듭제곱법](power-iteration.md)은 원하는 고유벡터 쪽 성분을 고윳값 비율만큼만 키워서, 고윳값끼리 가까우면 곱셈이 많이 든다. 같은 곱셈 수로 Chebyshev 다항식을 곱하면 원하지 않는 구간의 성분은 $1$ 이하로 묶이고 원하는 성분은 훨씬 크게 자란다.

# 직관

$A=\mathrm{diag}(1,2,3)$ 의 고윳값 $3$ 의 고유벡터 $e_3$ 을 $x_0=(1,1,1)$ 에서 찾는다. 거듭제곱법으로 $A$ 를 두 번 곱하면 $A^2x_0=(1,4,9)$ 이고, 가장 큰 원하지 않는 성분과 원하는 성분의 비는 $4/9=0.44$ 다.

원하지 않는 고윳값은 구간 $\lbrack 1,2\rbrack$ 에 있다. 이 구간을 $\lbrack -1,1\rbrack$ 로 옮기는 $t=2\lambda-3$ 에 이차 Chebyshev 다항식 $T_2(t)=2t^2-1$ 을 합성하면 다음 다항식이 나온다.

$$
p(\lambda)=T_2(2\lambda-3)=2(2\lambda-3)^2-1
$$

$p(1)=1$, $p(2)=1$, $p(3)=17$ 이므로 $p(A)x_0=(1,1,17)$ 이고 성분의 비는 $1/17=0.059$ 다. $p(A)x_0$ 도 $A$ 를 두 번 곱해 계산하므로 곱셈 수는 거듭제곱법과 같다.

넷째 차수로 올리면 거듭제곱법의 비는 $16/81=0.20$, Chebyshev 다항식의 비는 $1/T_4(3)=1/577$ 이다. 다항식의 차수가 오를수록 차이가 벌어진다.

# 정의

## Chebyshev 거르개

$A$ 가 대칭행렬이고 원하지 않는 고윳값이 구간 $\lbrack a,b\rbrack$ 에 있다고 하자. $c=(a+b)/2$, $e=(b-a)/2$ 로 두고 다음 다항식을 차수 $k$ 의 **Chebyshev 거르개(Chebyshev filter)** 라 한다[^1].

$$
p_k(\lambda)=T_k\Bigl(\frac{\lambda-c}{e}\Bigr)
$$

$\lambda\in\lbrack a,b\rbrack$ 에서 $\vert p_k(\lambda)\vert\le 1$ 이고, 구간 밖에서는 $\vert p_k(\lambda)\vert$ 가 $k$ 에 대해 지수적으로 커진다. 직관 절은 $a=1$, $b=2$, $c=3/2$, $e=1/2$, $k=2$ 다. $Y_j=p_j(A)X$ 는 Chebyshev 다항식의 세 항 점화식에서 나온 다음 세 식으로 계산한다.

$$
\begin{gathered}
Y_0=X \cr
Y_1=\frac{1}{e}(A-cI)X \cr
Y_{j+1}=\frac{2}{e}(A-cI)Y_j-Y_{j-1}
\end{gathered}
$$

## 반복

$n\times s$ 행렬 $X$ 에서 시작해 아래 네 단계를 되풀이하는 반복이 Chebyshev 거르기 부분공간 반복이다[^1].

1. $Y=p_k(A)X$ 를 계산한다.
2. $Y$ 의 열을 정규직교화해 $Q$ 를 얻는다.
3. $Q^{\mathsf T}AQ$ 의 고유분해로 Ritz 값과 Ritz 벡터를 구하고, Ritz 벡터를 새 $X$ 로 둔다.
4. Ritz 값 가운데 원하지 않는 것의 끝 값으로 $a$ 나 $b$ 를 갱신한다.

```javascript
function chebyshevFilter(matVec, X, k, a, b) {
  const c = (a + b) / 2, e = (b - a) / 2;
  let Yprev = X;
  let Y = scale(1 / e, sub(matVec(X), scale(c, X)));          // T_1
  for (let j = 1; j < k; j++) {
    const Ynext = sub(scale(2 / e, sub(matVec(Y), scale(c, Y))), Yprev); // T_{j+1}
    Yprev = Y;
    Y = Ynext;
  }
  return Y;
}
```

# 성질

## 증폭률

원하는 고윳값 $\lambda$ 가 구간 밖에 있고 $t=\vert\lambda-c\vert/e\gt 1$ 이면, 한 번 거른 뒤 원하는 성분은 원하지 않는 성분에 비해 적어도 $T_k(t)$ 배 커진다. $T_k(t)=\cosh(k\thinspace\mathrm{arccosh}\thinspace t)$ 이므로 $t=1+\delta$ 에서 $\delta$ 가 작으면 다음 근사식이 성립한다.

$$
T_k(1+\delta)\approx\cosh\bigl(k\sqrt{2\delta}\bigr)
$$

같은 $k$ 번의 곱셈으로 거듭제곱법은 $(1+\delta)^k\approx e^{k\delta}$ 배를 얻으므로, 상대 간격 $\delta$ 가 작을수록 Chebyshev 거르개의 이득이 $\sqrt\delta$ 대 $\delta$ 의 차이로 커진다. 직관 절은 $t=3$ 이고 $T_2(3)=17$, $T_4(3)=577$ 이다.

## 구간 추정

$b$ 를 실제보다 작게 잡으면 원하지 않는 고윳값 일부가 구간 밖으로 나가 함께 증폭된다. $a$ 를 실제보다 크게 잡으면 구간 반대편 밖의 고윳값도 크게 증폭되므로, 반대쪽 끝은 [Lanczos 반복](lanczos-iteration.md) 몇 걸음의 Ritz 값에서 여유를 두고 바깥쪽으로 잡는다. 그 사이 끝은 직전 반복의 Ritz 값 가운데 원하지 않는 것의 최댓값으로 갱신한다.

## 비선형 고윳값 문제와 결합

Hamiltonian 행렬이 고유벡터에 따라 바뀌는 자기 일관 반복에서는, 바깥 반복마다 고유문제를 정확히 풀지 않고 직전 고유벡터 묶음에 거르개를 한 번만 쓴다. 바깥 반복이 수렴하면서 행렬이 덜 바뀌므로, 거르기 한 번이 고유벡터를 따라가기에 충분하다[^2].

# 활용

- 전자 구조 계산. 밀도범함수 이론(density functional theory)의 Kohn–Sham 방정식에서 점유 상태 수천 개의 고유벡터를 거르기 한 번씩으로 갱신해, 바깥 반복마다 고유문제를 끝까지 푸는 방법보다 계산량을 줄인다[^2].
- 스펙트럼 군집. 그래프 [Laplacian 행렬](graph-laplacian.md)의 작은 고윳값 몇 개의 고유벡터를 구할 때, 큰 고윳값 구간을 거르개로 눌러 작은 쪽 성분을 키운다.
- 다항식 전처리와 같은 계산. 거르개의 계산은 [다항식 전처리](polynomial-preconditioning.md)처럼 $A$ 를 곱하는 일만 하고 내적이 없어, 분산 메모리 계산기와 GPU(graphics processing unit)에서 효율이 높다.

[^1]: Y. Saad, *Numerical Methods for Large Eigenvalue Problems*, revised ed., SIAM (2011), 7 장.
[^2]: Y. Zhou, Y. Saad, M. L. Tiago, J. R. Chelikowsky, "Self-consistent-field calculations using Chebyshev-filtered subspace iteration", *Journal of Computational Physics* 219 (2006), 172–184.

# 연관 문서

## 선수지식

- [거듭제곱법](power-iteration.md)
- [Chebyshev 다항식](chebyshev-polynomials.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
