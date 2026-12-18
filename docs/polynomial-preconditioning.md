# 다항식 전처리

# 개요

**다항식 전처리(polynomial preconditioning)** 는 계수행렬 $A$ 의 다항식 $p(A)$ 를 [전처리](preconditioning.md) 행렬 $M^{-1}$ 로 쓰는 방법이다. 불완전 분해 전처리는 걸음마다 삼각계를 풀어야 해서, 수천 개의 프로세서가 나누어 계산할 때 앞 성분이 끝나기를 기다리는 시간이 길다. 다항식 전처리는 $A$ 와 벡터의 곱 몇 번만으로 $M^{-1}v$ 를 계산하므로 이 기다림이 없고, $p$ 는 $A$ 의 고윳값 구간에서 $\lambda p(\lambda)$ 가 $1$ 에 가깝도록 고른다.

# 직관

$A=\mathrm{diag}(1,2,3)$ 처럼 고윳값이 $\lbrack 1,3\rbrack$ 에 있는 대칭 양정부호 행렬을 [공액기울기법](conjugate-gradient.md)으로 푼다. 조건수는 $3$ 이다. $M^{-1}=p(A)$ 로 두면 전처리한 행렬 $p(A)A$ 의 고윳값은 $\lambda p(\lambda)$ 이고, 이 값들이 $1$ 근처에 모일수록 조건수가 작다.

일차식 $p(\lambda)=\alpha+\beta\lambda$ 가운데 $\lbrack 1,3\rbrack$ 에서 $\vert 1-\lambda p(\lambda)\vert$ 의 최댓값을 가장 작게 하는 것을 고른다. $1-\lambda p(\lambda)$ 는 $0$ 에서 값이 $1$ 인 이차식이고, [Chebyshev 반복](chebyshev-iteration.md)의 두 걸음 배율 $\bigl(2(2-\lambda)^2-1\bigr)/7$ 이 그 답이다. 여기서 $p$ 를 풀면 다음 다항식이 나온다.

$$
p(\lambda)=\frac{8-2\lambda}{7}
$$

$p(A)A$ 의 고윳값은 $\lambda(8-2\lambda)/7$ 이고 $\lambda=1,2,3$ 에서 $6/7$, $8/7$, $6/7$ 이다. 조건수가 $3$ 에서 $4/3$ 으로 줄었다. $p(A)v=(8v-2Av)/7$ 은 $A$ 를 벡터에 한 번 곱해 계산한다.

# 정의

$d$ 차 이하의 다항식 $p$ 에 대해 $Ax=b$ 대신 다음 계를 푸는 것을 $d$ 차 다항식 전처리라 한다[^1].

$$
p(A)Ax=p(A)b
$$

$1-\lambda p(\lambda)$ 를 **잔차 다항식(residual polynomial)** 이라 한다. $A$ 가 대칭 양정부호이고 $A$ 의 고윳값에서 $p\gt 0$ 이면 $p(A)$ 는 대칭 양정부호이고 $A$ 와 교환하므로, 전처리된 공액기울기법을 그대로 쓴다. 직관 절의 $p$ 는 $\lambda\lt 4$ 에서 양수다.

고윳값이 $\lbrack a,b\rbrack$ ($0\lt a\lt b$) 에 있을 때 잔차 다항식의 최댓값을 가장 작게 하는 $p$ 를 **Chebyshev 전처리 다항식(Chebyshev preconditioning polynomial)** 이라 한다. 그 잔차 다항식은 [Chebyshev 다항식](chebyshev-polynomials.md) $T_{d+1}$ 을 구간에 맞춘 다음 식이다.

$$
1-\lambda p(\lambda)=\frac{T_{d+1}\bigl((b+a-2\lambda)/(b-a)\bigr)}{T_{d+1}\bigl((b+a)/(b-a)\bigr)}
$$

$p(A)v$ 는 이 다항식의 세 항 점화식으로 계산하며, $A$ 를 벡터에 $d$ 번 곱한다.

# 성질

## Krylov 부분공간의 포함

$d$ 차 다항식 전처리를 한 공액기울기법의 $m$ 걸음 근사해는 $x_0+\mathcal K_{m(d+1)}(A,r_0)$ 에 있다. 이 공간에서 $A$-노름 오차가 가장 작은 점은 전처리 없는 공액기울기법의 $m(d+1)$ 걸음 근사해이므로, $A$ 를 곱한 총횟수로 세면 다항식 전처리는 전처리 없는 공액기울기법보다 빠를 수 없다[^2]. 다항식 전처리가 줄이는 것은 걸음 수, 곧 내적과 벡터 갱신의 횟수다.

## 병렬 계산의 비용

공액기울기법의 내적은 모든 프로세서의 값을 모으는 통신이 필요하지만 $A$ 를 곱하는 계산은 이웃 프로세서끼리 주고받는 통신만 필요하다. $d$ 차 다항식 전처리는 곱 $d+1$ 번마다 내적을 한 번만 하므로, 통신이 비싼 계산기에서 실행 시간이 준다. 삼각계 풀이가 없어 GPU(graphics processing unit)처럼 같은 연산을 많이 한꺼번에 하는 장치에도 맞는다.

## 다항식의 선택

구간 끝 $a$ 를 실제 최소 고윳값보다 크게 잡으면 Chebyshev 다항식은 구간 밖에서 빠르게 커져 $p(A)A$ 의 고윳값이 음수가 될 수 있다. 구간 위에서 가중 제곱 적분을 최소화하는 최소제곱 다항식은 구간 추정에 덜 민감하다[^3]. $\Vert I-\omega A\Vert\lt 1$ 이면 Neumann 급수를 자른 다음 다항식도 쓰인다. 합은 $k=0,\dots,d$ 에 걸친다.

$$
p(A)=\omega\sum(I-\omega A)^k
$$

## 대칭이 아닌 행렬

대칭이 아닌 행렬에서는 [GMRES](gmres.md)를 한 번 짧게 돌려 얻은 잔차 다항식으로 $p$ 를 정하고, 그 $p(A)$ 를 오른쪽 전처리로 쓴 GMRES 를 다시 돌린다. 재시작 길이가 같아도 한 주기의 다항식 차수가 높아져 재시작 GMRES 의 정체를 줄인다.

# 활용

- 대규모 병렬 계산. 전역 통신이 비싼 분산 메모리 계산기에서 구조 해석과 유체 계산의 대칭 양정부호 계를 Chebyshev 다항식 전처리의 공액기울기법으로 푼다.
- 다중격자의 매끄럽게 하기. [다중격자](multigrid.md)의 매끄럽게 하기 단계로 Gauss–Seidel 대신 Chebyshev 다항식을 쓰면, 고주파 고윳값 구간 $\lbrack b/30,b\rbrack$ 정도에서만 잔차 다항식을 작게 하면 되고 병렬화가 쉽다.
- 고윳값 계산의 거르기. 원하지 않는 고윳값 구간에서 작은 다항식 $p(A)$ 를 부분공간 반복에 곱해 원하는 고윳값 쪽 성분을 키운다.

[^1]: O. G. Johnson, C. A. Micchelli, G. Paul, "Polynomial preconditioners for conjugate gradient calculations", *SIAM Journal on Numerical Analysis* 20 (1983), 362–376.

[^2]: Y. Saad, *Iterative Methods for Sparse Linear Systems*, 2nd ed., SIAM (2003), 12 장.

[^3]: Y. Saad, "Practical use of polynomial preconditionings for the conjugate gradient method", *SIAM Journal on Scientific and Statistical Computing* 6 (1985), 865–881.

# 연관 문서

## 선수지식

- [전처리](preconditioning.md)
- [Chebyshev 반복](chebyshev-iteration.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
