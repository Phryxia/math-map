# 조화 Ritz 값

# 개요

**조화 Ritz 값(harmonic Ritz value)** 은 부분공간에서 행렬의 고윳값을 근사할 때, 목표값 $\sigma$ 에서 가까운 근사가 실제로 가까운 고윳값을 뜻하도록 고친 근사값이다. 스펙트럼 한가운데의 고윳값을 찾을 때 보통의 Ritz 값은 목표값에 딱 맞으면서도 그 Ritz 벡터가 엉뚱한 고유벡터들의 평균일 수 있다. 조화 Ritz 값은 $(A-\sigma I)^{-1}$ 의 Ritz 값의 역수로 정해, 목표값에 가까우면 Ritz 벡터의 잔차도 작다는 것을 보장한다.

# 직관

$A=\mathrm{diag}(1,2,3)$ 에서 $\sigma=2.2$ 근처의 고윳값 $2$ 를 찾는다. 부분공간이 벡터 $v=(1,0,1)/\sqrt2$ 하나로 펼쳐진 직선이면 [Rayleigh 몫](rayleigh-quotient.md)은 $v^{\mathsf T}Av=(1+3)/2=2$ 로, 찾는 고윳값과 정확히 같다. 그런데 $v$ 는 고유벡터 $e_2$ 와 직교하고, 고윳값 $1$ 과 $3$ 의 고유벡터를 반씩 섞은 것이다.

$B=A-2.2I=\mathrm{diag}(-1.2,-0.2,0.8)$ 로 두고 $B^{-1}$ 의 관점에서 다시 잰다. $v$ 에서 $\Vert Bv\Vert^2=(1.44+0.64)/2=1.04$, $v^{\mathsf T}Bv=(-1.2+0.8)/2=-0.2$ 이고, 그 비는 $\mu=1.04/(-0.2)=-5.2$ 다. 이 값으로 고친 근사는 $\sigma+\mu=-3.0$ 이어서 목표값 $2.2$ 에서 멀다. $v$ 가 $2.2$ 근처의 고유벡터가 아니라는 것이 드러났다.

# 정의

열이 정규직교인 $V$ 가 부분공간의 기저이고 $\sigma$ 가 목표값이라 하자. $W=(A-\sigma I)V$ 로 두고, 다음 등식을 만족하는 $\mu$ 와 $y\ne 0$ 에 대해 $\tilde\theta=\sigma+\mu$ 를 조화 Ritz 값, $u=Vy$ 를 **조화 Ritz 벡터(harmonic Ritz vector)** 라 한다[^1].

$$
W^{\mathsf T}Wy=\mu\thinspace W^{\mathsf T}Vy
$$

이 식은 $(A-\sigma I)u-\mu u$ 가 $W$ 의 열공간에 직교한다는 조건과 같다. $W^{\mathsf T}V$ 가 가역이면 $1/\mu$ 는 $W$ 의 열공간에서 구한 $(A-\sigma I)^{-1}$ 의 Ritz 값이다. 직관 절은 $V=(v)$, $W^{\mathsf T}W=1.04$, $W^{\mathsf T}V=-0.2$ 다.

# 성질

## 잔차 상한

$\Vert u\Vert=1$ 인 조화 Ritz 벡터는 다음 부등식을 만족한다[^2].

$$
\Vert(A-\sigma I)u\Vert\le\vert\tilde\theta-\sigma\vert
$$

증명은 $(A-\sigma I)u$ 가 $W$ 의 열공간에 있다는 데서 시작한다. 그러면 정의의 직교 조건에서 $\Vert(A-\sigma I)u\Vert^2=\mu\thinspace u^{\mathsf T}(A-\sigma I)^{\mathsf T}u$ 이다. 오른쪽은 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 $\vert\mu\vert\thinspace\Vert(A-\sigma I)u\Vert$ 이하다.

$A$ 가 대칭이면 $\min_i\vert\lambda_i-\sigma\vert\le\Vert(A-\sigma I)u\Vert$ 이므로, 목표값에 가까운 조화 Ritz 값은 목표값 근처에 실제 고윳값이 있음을 보장한다. 보통의 Ritz 값에는 이런 보장이 없고, 직관 절의 $2$ 가 그 예다. 직관 절에서 $\Vert Bv\Vert=1.02\le 5.2$ 다.

## 목표값 근처부터 수렴

$1/\mu$ 는 $(A-\sigma I)^{-1}$ 의 Ritz 값이고, $(A-\sigma I)^{-1}$ 의 고윳값 $1/(\lambda_i-\sigma)$ 가운데 절댓값이 가장 큰 것은 $\sigma$ 에 가장 가까운 $\lambda_i$ 에서 나온다. [Lanczos 반복](lanczos-iteration.md)에서 Ritz 값이 스펙트럼의 끝에서 먼저 수렴하듯, 조화 Ritz 값은 $\sigma$ 에 가까운 고윳값부터 수렴한다. 역행렬을 계산하지 않고 $A$ 를 곱하는 계산만으로 이 성질을 얻는다.

## GMRES 잔차 다항식의 근

$\sigma=0$ 이고 $V$ 가 Krylov 부분공간 $\mathcal K_m(A,r_0)$ 의 기저이면, 조화 Ritz 값은 [GMRES](gmres.md)의 $m$ 번째 잔차 다항식의 근이다[^2]. GMRES 가 잔차를 최소화하며 고르는 다항식의 근이 원점 쪽에서 본 고윳값의 근사라는 뜻이다.

# 활용

- 내부 고윳값. [Jacobi–Davidson 방법](jacobi-davidson.md)으로 스펙트럼 가운데의 고윳값을 찾을 때, 탐색 공간에서 다음 근사를 Ritz 쌍 대신 목표값에 가장 가까운 조화 Ritz 쌍으로 고른다[^1].
- 축소 재시작 GMRES. 재시작할 때 원점에 가까운 조화 Ritz 벡터 몇 개를 남기면 작은 고윳값이 만드는 정체가 줄고, 이 방법을 GMRES-DR(GMRES with deflated restarting)이라 한다[^3].
- [혼합 GMRES 방법](hybrid-gmres.md). GMRES 몇 걸음으로 얻은 조화 Ritz 값을 걸음 크기의 역수로 써서 [정지 반복법](stationary-iterative-methods.md)의 Richardson 반복을 내적 없이 되풀이한다.
- 고윳값 구간의 판정. 대칭행렬에서 조화 Ritz 값과 잔차 상한으로 목표값 근처의 구간에 고윳값이 있는지 반복 중에 판정한다.

[^1]: R. B. Morgan, "Computing interior eigenvalues of large matrices", *Linear Algebra and its Applications* 154–156 (1991), 289–309.

[^2]: C. C. Paige, B. N. Parlett, H. A. van der Vorst, "Approximate solutions and eigenvalue bounds from Krylov subspaces", *Numerical Linear Algebra with Applications* 2 (1995), 115–133.

[^3]: R. B. Morgan, "GMRES with deflated restarting", *SIAM Journal on Scientific Computing* 24 (2002), 20–37.

# 연관 문서

## 선수지식

- [Lanczos 반복](lanczos-iteration.md)

## 더 알아보기

- [혼합 GMRES 방법](hybrid-gmres.md)

#linear_algebra #algorithms #computation
