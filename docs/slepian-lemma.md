# Slepian 보조정리

# 개요

**Slepian 보조정리(Slepian's lemma)** 는 분산이 같은 두 정규분포 벡터 가운데 성분끼리의 상관이 작은 쪽의 최댓값이 더 크다는 비교 정리다. 표준정규분포를 따르는 두 값의 최댓값은 두 값이 같으면 평균이 $0$ 이고, 서로 독립이면 평균이 $1/\sqrt\pi\approx 0.56$ 이다.

정규분포 벡터의 최댓값은 대개 직접 계산할 수 없다. 이 정리는 그 최댓값을 상관 구조가 단순한 다른 벡터의 최댓값과 비교해 위아래로 누른다.

# 직관

$X_1,X_2$ 가 각각 표준[정규분포](normal-distribution.md)를 따르고 상관계수가 $\rho$ 라 하자. 두 값의 최댓값은 다음과 같고 첫 항의 평균은 $0$ 이다.

$$
\max(X_1,X_2)=\frac12(X_1+X_2)+\frac12\vert X_1-X_2\vert
$$

$X_1-X_2$ 는 분산이 $2(1-\rho)$ 인 정규분포이므로 둘째 항의 평균에서 다음이 나온다.

$$
\mathbb E\max(X_1,X_2)=\frac12\sqrt{2(1-\rho)}\sqrt{\frac{2}{\pi}}=\sqrt{\frac{1-\rho}{\pi}}
$$

$\rho=1$ 이면 두 값이 같아 $0$, $\rho=0$ 이면 $1/\sqrt\pi$, $\rho=-1$ 이면 $\sqrt{2/\pi}$ 다. 상관이 작을수록 두 값이 따로 움직이고, 둘 가운데 큰 것이 더 커진다.

최댓값의 분포 전체도 같은 방향으로 움직인다. 두 값이 모두 $0$ 이하일 확률은 $\frac14+\frac{1}{2\pi}\arcsin\rho$ 이고 $\rho$ 가 작을수록 작다. 성분이 $n$ 개이고 쌍마다 상관이 다른 경우에도 이 비교가 성립한다는 것이 Slepian 보조정리다.

# 정의

## Slepian 보조정리

$X=(X_1,\dots,X_n)$, $Y=(Y_1,\dots,Y_n)$ 이 평균이 $0$ 인 정규분포 벡터이고 다음을 만족한다고 하자.

- 모든 $i$ 에서 $\mathbb E X_i^2=\mathbb E Y_i^2$.
- 모든 $i\ne j$ 에서 $\mathbb E X_iX_j\le\mathbb E Y_iY_j$.

그러면 모든 실수 $t$ 에서 다음이 성립한다[^1].

$$
\mathbb P\bigl(\max_iX_i\gt t\bigr)\ge\mathbb P\bigl(\max_iY_i\gt t\bigr)
$$

특히 $\mathbb E\max_iX_i\ge\mathbb E\max_iY_i$ 다. 직관 절에서 $X$ 의 상관이 $\rho_X$, $Y$ 의 상관이 $\rho_Y\ge\rho_X$ 인 경우다.

## Sudakov–Fernique 부등식

분산이 같다는 조건을 빼고 증분만 비교한 다음 정리를 **Sudakov–Fernique 부등식(Sudakov–Fernique inequality)** 이라 한다[^2]. 평균이 $0$ 인 정규분포 벡터 $X,Y$ 가 모든 $i,j$ 에서 다음을 만족하면 $\mathbb E\max_iX_i\ge\mathbb E\max_iY_i$ 다.

$$
\mathbb E(X_i-X_j)^2\ge\mathbb E(Y_i-Y_j)^2
$$

분산이 같으면 $\mathbb E(X_i-X_j)^2=\mathbb E X_i^2+\mathbb E X_j^2-2\mathbb E X_iX_j$ 이므로, 이 조건은 Slepian 보조정리의 상관 조건과 같다.

# 성질

## Gauss 보간에 의한 증명

$X$ 와 $Y$ 를 독립으로 두고 $Z(s)=\sqrt sX+\sqrt{1-s}Y$, $0\le s\le 1$ 로 잇는다. 두 번 미분가능하고 도함수가 적당히 자라는 $f:\mathbb R^n\to\mathbb R$ 에 대해 정규분포의 부분적분으로 다음이 나온다.

$$
\frac{d}{ds}\mathbb E f(Z(s))=\frac12\sum_{i,j}\bigl(\mathbb E X_iX_j-\mathbb E Y_iY_j\bigr)\thinspace\mathbb E\thinspace\partial_i\partial_jf(Z(s))
$$

Slepian 보조정리에서는 $h$ 를 $(-\infty,t\rbrack$ 의 지시함수를 근사하는 매끄러운 감소함수로 잡고 $f(x)=\prod_ih(x_i)$ 로 둔다. $i\ne j$ 이면 다음과 같이 이계 편도함수가 $0$ 이상이다.

$$
\partial_i\partial_jf=h'(x_i)h'(x_j)\prod_{k\ne i,j}h(x_k)\ge 0
$$

한편 대각 항의 계수는 $0$, 비대각 항의 계수는 $0$ 이하다. 도함수가 $0$ 이하이므로 $\mathbb E f(X)\le\mathbb E f(Y)$, 곧 $\mathbb P(\max X_i\le t)\le\mathbb P(\max Y_i\le t)$ 다.

Sudakov–Fernique 부등식은 $f(x)=\beta^{-1}\log\sum_ie^{\beta x_i}$ 로 같은 계산을 하고 $\beta\to\infty$ 로 보낸다. 이 $f$ 의 이계도함수를 넣으면 계수가 증분의 차로 묶인다.

## Sudakov 하한

평균이 $0$ 인 [Gauss 과정](gaussian-processes.md) $(X_u)\_{u\in U}$ 에 거리 $d(u,v)=(\mathbb E(X_u-X_v)^2)^{1/2}$ 를 주고, $U$ 를 반지름 $\varepsilon$ 인 공으로 덮는 데 드는 최소 개수를 $N(U,d,\varepsilon)$ 이라 한다. 절대상수 $c\gt 0$ 에 대해 다음이 성립한다[^3].

$$
\mathbb E\sup_{u\in U}X_u\ge c\thinspace\varepsilon\sqrt{\log N(U,d,\varepsilon)}
$$

증명의 요지. 서로 거리가 $\varepsilon$ 이상인 점 $N$ 개를 고르고, 독립인 표준정규 $g_1,\dots,g_N$ 으로 $Y_i=\varepsilon g_i/\sqrt 2$ 를 둔다. $\mathbb E(Y_i-Y_j)^2=\varepsilon^2$ 이므로 Sudakov–Fernique 부등식에서 $\mathbb E\max X\ge(\varepsilon/\sqrt 2)\mathbb E\max_ig_i$ 이고, 독립 표준정규 $N$ 개의 최댓값의 평균은 $\sqrt{\log N}$ 의 상수배 이상이다. [경험 과정](empirical-process.md)의 Dudley 적분은 같은 덮개수로 쓴 위쪽 한계다.

## Gauss 행렬의 노름

$G$ 가 성분이 독립 표준정규인 $m\times n$ 행렬이면 다음이 성립한다[^4].

$$
\mathbb E\Vert G\Vert\le\sqrt m+\sqrt n
$$

단위벡터 $u\in\mathbb R^n$, $v\in\mathbb R^m$ 에 대해 $X\_{u,v}=\langle Gu,v\rangle$ 와 $Y\_{u,v}=\langle g,u\rangle+\langle h,v\rangle$ 를 비교한다. $g,h$ 는 독립인 표준정규 벡터다. 계산하면 다음이 성립한다.

$$
\mathbb E(X\_{u,v}-X\_{u',v'})^2\le\Vert u-u'\Vert^2+\Vert v-v'\Vert^2=\mathbb E(Y\_{u,v}-Y\_{u',v'})^2
$$

그러므로 Sudakov–Fernique 부등식에서 $\mathbb E\Vert G\Vert=\mathbb E\sup X\le\mathbb E\sup Y=\mathbb E\Vert g\Vert+\mathbb E\Vert h\Vert$ 이다.

# 활용

- Gauss 과정의 유계성. Sudakov 하한과 Dudley 적분이 $\mathbb E\sup X_u$ 를 덮개수로 위아래에서 누르고, 두 한계의 간격을 메운 것이 Talagrand 의 [일반 사슬](generic-chaining.md)이다.
- 무작위 행렬. Gordon 은 같은 보간으로 최소최대 꼴의 비교 부등식인 [Gordon 부등식](gordon-inequality.md)을 증명했고[^5], 여기서 $m\ge n$ 일 때 가장 작은 특이값의 평균이 $\sqrt m-\sqrt n$ 이상이라는 것이 나온다[^4]. [Marchenko–Pastur 법칙](marchenko-pastur.md)의 지지 구간 끝점 $(\sqrt m\pm\sqrt n)^2$ 과 같은 값이다.
- 압축 센싱. [압축 센싱](compressed-sensing.md)에서 무작위 측정 행렬의 영공간이 희소 벡터를 피하는 데 필요한 측정 수를 Gordon 부등식의 그물 통과 정리로 계산한다.
- [Gauss 등주부등식](gaussian-isoperimetric-inequality.md)과의 대비. 그 부등식은 최댓값이 평균에서 벗어날 확률을, 비교 부등식은 평균 자체를 다룬다.

[^1]: D. Slepian, "The one-sided barrier problem for Gaussian noise", Bell System Technical Journal 41 (1962), 463–501.
[^2]: X. Fernique, "Regularité des trajectoires des fonctions aléatoires gaussiennes", École d'Été de Probabilités de Saint-Flour IV, Lecture Notes in Mathematics 480 (1975), 1–96.
[^3]: V. N. Sudakov, "Gaussian random processes and measures of solid angles in Hilbert space", Soviet Mathematics Doklady 12 (1971), 412–415.
[^4]: K. R. Davidson, S. J. Szarek, "Local operator theory, random matrices and Banach spaces", Handbook of the Geometry of Banach Spaces I (2001), 317–366.
[^5]: Y. Gordon, "Some inequalities for Gaussian processes and applications", Israel Journal of Mathematics 50 (1985), 265–289.

# 연관 문서

## 선수지식

- [Gauss 과정](gaussian-processes.md)

## 더 알아보기

- [Gordon 부등식](gordon-inequality.md)
- [일반 사슬](generic-chaining.md)

#probability #analysis #statistics
