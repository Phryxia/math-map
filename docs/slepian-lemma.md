# Slepian 보조정리

# 개요

**Slepian 보조정리(Slepian's lemma)** 는 분산이 같은 두 정규분포 벡터 가운데 성분끼리의 상관이 작은 쪽의 최댓값이 더 크다는 비교 정리다. 표준정규분포를 따르는 두 값의 최댓값은 두 값이 같으면 평균이 $0$ 이고, 서로 독립이면 평균이 $1/\sqrt\pi\approx 0.56$ 이다.

정규분포 벡터의 최댓값은 대개 직접 계산할 수 없다. 이 정리는 그 최댓값을 상관 구조가 단순한 다른 벡터의 최댓값과 비교해 위아래로 누른다.

# 직관

$X_1,X_2$ 가 각각 표준[정규분포](normal-distribution.md)를 따르고 상관계수가 $\rho$ 라 하자. 두 값의 최댓값은 다음과 같고 첫 항의 평균은 $0$ 이다.

$$
\max(X_1,X_2)=\frac12(X_1+X_2)+\frac12\vert X_1-X_2\vert
$$

$X_1-X_2$ 의 분산은 두 분산의 합에서 공분산의 두 배를 뺀 $1+1-2\rho=2(1-\rho)$ 이다. 표준편차가 $s$ 인 평균 $0$ 정규분포의 절댓값은 평균이 $s\sqrt{2/\pi}$ 이므로 둘째 항의 평균에서 다음이 나온다.

$$
\begin{aligned}
\mathbb E\max(X_1,X_2)
&=\frac12\sqrt{2(1-\rho)}\sqrt{\frac{2}{\pi}}\cr
&=\sqrt{\frac{1-\rho}{\pi}}
\end{aligned}
$$

$\rho=1$ 이면 두 값이 같아 $0$, $\rho=0$ 이면 $1/\sqrt\pi$, $\rho=-1$ 이면 $\sqrt{2/\pi}$ 다. 상관이 작을수록 두 값이 따로 움직이고, 둘 가운데 큰 것이 더 커진다.

최댓값의 분포 전체도 같은 방향으로 움직인다. 두 값이 모두 $0$ 이하일 확률은 다음과 같고 $\rho$ 가 작을수록 작다.

$$
\mathbb P(X_1\le 0,\thinspace X_2\le 0)=\frac14+\frac{1}{2\pi}\arcsin\rho
$$

$\rho=0$ 이면 독립이라 $1/4$ 이고, $\rho=1$ 이면 두 값이 같아 $1/2$ 이다. 모두 $0$ 이하일 확률이 작다는 것은 최댓값이 $0$ 을 넘을 확률이 크다는 뜻이다. 성분이 $n$ 개이고 쌍마다 상관이 다른 경우에도 이 비교가 성립한다는 것이 Slepian 보조정리다.

# 정의

## Slepian 보조정리

$X=(X_1,\dots,X_n)$, $Y=(Y_1,\dots,Y_n)$ 이 평균이 $0$ 인 정규분포 벡터이고 다음을 만족한다고 하자.

- 모든 $i$ 에서 $\mathbb E X_i^2=\mathbb E Y_i^2$.
- 모든 $i\ne j$ 에서 $\mathbb E X_iX_j\le\mathbb E Y_iY_j$.

그러면 모든 실수 $t$ 에서 다음이 성립한다[^1].

$$
\mathbb P\bigl(\max_iX_i\gt t\bigr)\ge\mathbb P\bigl(\max_iY_i\gt t\bigr)
$$

곧 상관이 작은 $X$ 의 최댓값이 어떤 문턱 $t$ 를 넘을 확률이 언제나 더 크다. 모든 $t$ 에서 넘을 확률이 크면 평균도 크므로, 특히 $\mathbb E\max_iX_i\ge\mathbb E\max_iY_i$ 다. 직관 절의 두 성분 경우로 보면 $X$ 의 상관이 $\rho_X$, $Y$ 의 상관이 $\rho_Y\ge\rho_X$ 인 상황이다.

## Sudakov–Fernique 부등식

분산이 같다는 조건을 빼고 증분만 비교한 다음 정리를 **Sudakov–Fernique 부등식(Sudakov–Fernique inequality)** 이라 한다[^2]. 평균이 $0$ 인 정규분포 벡터 $X,Y$ 가 모든 $i,j$ 에서 다음을 만족하면 $\mathbb E\max_iX_i\ge\mathbb E\max_iY_i$ 다.

$$
\mathbb E(X_i-X_j)^2\ge\mathbb E(Y_i-Y_j)^2
$$

증분의 제곱 평균을 풀면 다음과 같다.

$$
\begin{aligned}
\mathbb E(X_i-X_j)^2
&=\mathbb E X_i^2+\mathbb E X_j^2\cr
&\quad-2\thinspace\mathbb E X_iX_j
\end{aligned}
$$

분산이 같으면 앞 두 항이 $X$ 와 $Y$ 에서 같으므로, 증분이 크다는 조건은 공분산이 작다는 Slepian 보조정리의 조건과 같다. 다만 결론은 평균의 비교뿐이고 꼬리 확률의 비교는 얻지 못한다.

# 성질

## Gauss 보간에 의한 증명

생각은 $Y$ 에서 $X$ 로 공분산을 조금씩 바꾸며 $f$ 의 평균이 어느 쪽으로 움직이는지 보는 것이다. $X$ 와 $Y$ 를 독립으로 두고 $0\le s\le 1$ 에서 다음처럼 잇는다.

$$
Z(s)=\sqrt s\thinspace X+\sqrt{1-s}\thinspace Y
$$

$Z(0)=Y$, $Z(1)=X$ 이고, $Z(s)$ 의 공분산은 두 공분산을 $s$ 와 $1-s$ 로 섞은 것이다. 두 번 미분가능하고 도함수가 적당히 자라는 $f:\mathbb R^n\to\mathbb R$ 에 대해 정규분포의 부분적분(Stein 항등식)으로 다음이 나온다.

$$
\frac{d}{ds}\mathbb E f(Z(s))=\frac12\sum_{i,j}\bigl(\mathbb E X_iX_j-\mathbb E Y_iY_j\bigr)\thinspace\mathbb E\thinspace\partial_i\partial_jf(Z(s))
$$

Slepian 보조정리에서는 $h$ 를 $(-\infty,t\rbrack$ 의 지시함수를 근사하는 매끄러운 감소함수로 잡고 $f(x)=\prod_ih(x_i)$ 로 둔다. $i\ne j$ 이면 다음과 같이 이계 편도함수가 $0$ 이상이다.

$$
\partial_i\partial_jf=h'(x_i)h'(x_j)\prod_{k\ne i,j}h(x_k)\ge 0
$$

$h$ 가 감소함수라 $h'$ 끼리의 곱이 $0$ 이상이다. 한편 분산이 같으니 대각 항의 계수는 $0$ 이고, 비대각 항의 계수는 가정에서 $0$ 이하다. 그래서 $s$ 에 대한 도함수가 $0$ 이하이고 $\mathbb E f(X)\le\mathbb E f(Y)$ 다. $f$ 는 모든 성분이 $t$ 이하라는 사건의 지시함수에 가까우므로 극한에서 다음이 나온다.

$$
\mathbb P\bigl(\max_iX_i\le t\bigr)\le\mathbb P\bigl(\max_iY_i\le t\bigr)
$$

여사건으로 바꾸면 정의 절의 부등식이다.

Sudakov–Fernique 부등식은 최댓값을 매끄럽게 만든 다음 함수로 같은 계산을 한다.

$$
f(x)=\frac1\beta\log\sum_ie^{\beta x_i}
$$

$\beta$ 가 클수록 $f(x)$ 는 $\max_ix_i$ 에 가까워지고, 그 차는 $\log n/\beta$ 이하다. 이 $f$ 의 이계도함수를 넣으면 계수가 증분의 차로 묶여 부호가 정해지고, $\beta\to\infty$ 로 보내면 평균의 비교가 남는다.

## Sudakov 하한

첨자 집합 $U$ 의 각 원소 $u$ 마다 값 $X_u$ 가 있는 평균 $0$ 의 [Gauss 과정](gaussian-processes.md)을 생각하고, 두 첨자 사이에 다음 거리를 준다.

$$
d(u,v)=\sqrt{\mathbb E(X_u-X_v)^2}
$$

두 첨자가 이 거리로 가까우면 두 값이 거의 같이 움직인다. $U$ 를 반지름 $\varepsilon$ 인 공으로 덮는 데 드는 최소 개수를 $N(U,d,\varepsilon)$ 이라 하면, 절대상수 $c\gt 0$ 에 대해 다음이 성립한다[^3].

$$
\mathbb E\sup_{u\in U}X_u\ge c\thinspace\varepsilon\sqrt{\log N(U,d,\varepsilon)}
$$

곧 $\varepsilon$ 만큼 떨어진 첨자가 많을수록 최댓값의 평균이 커진다. 예를 들어 서로 $\varepsilon$ 이상 떨어진 첨자가 $e^{100}$ 개 있으면 오른쪽은 $10c\thinspace\varepsilon$ 이다.

증명의 요지. 서로 거리가 $\varepsilon$ 이상인 점 $N$ 개를 고르고, 독립인 표준정규 $g_1,\dots,g_N$ 으로 $Y_i=\varepsilon g_i/\sqrt 2$ 를 둔다. $Y$ 의 증분은 모두 $\mathbb E(Y_i-Y_j)^2=\varepsilon^2$ 이고 $X$ 의 증분은 $\varepsilon^2$ 이상이므로 Sudakov–Fernique 부등식이 쓰인다.

$$
\mathbb E\max_iX_{u_i}\ge\frac{\varepsilon}{\sqrt 2}\thinspace\mathbb E\max_ig_i
$$

독립 표준정규 $N$ 개의 최댓값의 평균은 $\sqrt{\log N}$ 의 상수배 이상이다. [경험 과정](empirical-process.md)의 Dudley 적분은 같은 덮개수로 쓴 위쪽 한계다.

## Gauss 행렬의 노름

$G$ 가 성분이 독립 표준정규인 $m\times n$ 행렬이면 다음이 성립한다[^4].

$$
\mathbb E\Vert G\Vert\le\sqrt m+\sqrt n
$$

예를 들어 $1000\times 1000$ 행렬이면 노름의 평균이 $2\sqrt{1000}\approx 63$ 이하다. 성분 하나의 크기가 $1$ 정도인데 노름이 $\sqrt{1000}$ 의 두 배 정도라는 뜻이다.

행렬의 노름은 단위벡터 쌍에 대한 최댓값이다. 단위벡터 $u\in\mathbb R^n$, $v\in\mathbb R^m$ 의 쌍을 첨자로 하는 두 Gauss 과정을 비교한다. $g\in\mathbb R^n$, $h\in\mathbb R^m$ 은 독립인 표준정규 벡터다.

$$
\begin{aligned}
X(u,v)&=\langle Gu,v\rangle\cr
Y(u,v)&=\langle g,u\rangle+\langle h,v\rangle
\end{aligned}
$$

$X$ 의 최댓값이 $\Vert G\Vert$ 이고, $Y$ 의 최댓값은 $u,v$ 를 따로 고를 수 있어 $\Vert g\Vert+\Vert h\Vert$ 다. 두 쌍 $(u,v)$ 와 $(u^\prime,v^\prime)$ 의 증분을 계산하면 다음이 성립한다.

$$
\begin{aligned}
\mathbb E\bigl(X(u,v)-X(u^\prime,v^\prime)\bigr)^2
&\le\Vert u-u^\prime\Vert^2+\Vert v-v^\prime\Vert^2\cr
&=\mathbb E\bigl(Y(u,v)-Y(u^\prime,v^\prime)\bigr)^2
\end{aligned}
$$

그러므로 Sudakov–Fernique 부등식을 $X$ 와 $Y$ 를 바꾼 방향으로 쓰면 다음이 나온다.

$$
\begin{aligned}
\mathbb E\Vert G\Vert
&=\mathbb E\sup X\le\mathbb E\sup Y\cr
&=\mathbb E\Vert g\Vert+\mathbb E\Vert h\Vert
\end{aligned}
$$

$\mathbb E\Vert g\Vert\le\sqrt{\mathbb E\Vert g\Vert^2}=\sqrt n$ 이고 $h$ 도 같아서 $\sqrt m+\sqrt n$ 이 나온다.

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
