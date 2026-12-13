# 분지 Brown 운동

# 개요

**분지 Brown 운동(branching Brownian motion)** 은 입자들이 각자 [Brown 운동](brownian-motion.md)으로 움직이다가 무작위 시각에 둘로 갈라지는 모형이다. 수직선의 원점에 입자 하나를 두면 시간 $t$ 뒤에는 평균 $e^t$ 개의 입자가 흩어져 있고, 가장 오른쪽 입자가 어디에 있는지를 묻는다.

가장 오른쪽 입자가 $x$ 보다 오른쪽에 있을 확률은 반응확산 방정식 하나의 해이고, 그 방정식의 진행파가 맨 앞 입자의 위치와 분포를 정한다.

# 직관

입자는 평균 시간 $1$ 마다 둘로 갈라지므로 시간 $t$ 에 입자 수의 기댓값은 $e^t$ 다. 입자 하나를 골라 그 가계를 거슬러 올라가면 위치는 평균 $0$, 분산 $t$ 인 정규분포를 따른다. 그래서 $x=at$ 보다 오른쪽에 있는 입자 수의 기댓값은 입자 수에 한 입자가 넘을 확률을 곱한 것이다. 정규분포의 꼬리 확률이 대략 $e^{-x^2/(2t)}$ 이므로 다음 규모가 된다.

$$
\begin{aligned}
e^t\thinspace\mathbb P\lbrack N(0,t)\gt at\rbrack&\approx e^t\cdot e^{-a^2t/2}\cr
&=e^{t(1-a^2/2)}
\end{aligned}
$$

$a\gt\sqrt 2$ 이면 지수가 음수라 이 값이 $0$ 으로 가므로 맨 앞 입자는 대략 $\sqrt 2\thinspace t$ 를 넘지 못한다. 예를 들어 $t=10$ 에서 입자는 평균 $e^{10}\approx22000$ 개이고, 맨 앞은 $10\sqrt2\approx14$ 근처다. [분지 무작위 걷기](branching-random-walk.md)의 속도 계산과 같다.

맨 앞 입자의 위치를 $M_t$ 라 하고 $u(t,x)=\mathbb P\lbrack M_t\gt x\rbrack$ 로 둔다. 처음 입자의 첫 짧은 시간 $h$ 를 보면 두 경우가 있다. 확률 $1-h$ 로 갈라지지 않고 Brown 운동으로 조금 움직인다. 이 경우만 있으면 $u$ 는 [열방정식](heat-equation.md) $\partial_tu=\frac12\partial_x^2u$ 를 따른다.

확률 $h$ 로 갈라지면 서로 독립인 두 복사본이 생긴다. 둘 다 $x$ 를 넘지 못할 확률이 $(1-u)^2$ 이므로 하나라도 넘을 확률은 $1-(1-u)^2$ 이다. 갈라지지 않았을 때의 값 $u$ 보다 다음만큼 크다.

$$
1-(1-u)^2-u=u-u^2=u(1-u)
$$

이 증가분이 확률 $h$ 로 일어나므로, 시간 $h$ 동안 $u$ 는 열방정식으로 바뀐 몫에 $h\thinspace u(1-u)$ 를 더한 만큼 바뀐다. $h$ 로 나누고 $h\to 0$ 으로 보내면 다음 방정식이 나온다.

$$
\partial_tu=\frac12\partial_x^2u+u(1-u)
$$

열방정식에 $u(1-u)$ 가 더해진 것이고, 이 항이 갈라짐의 몫이다. 처음에는 원점에 입자 하나가 있으므로 $u(0,x)$ 는 $x\lt 0$ 에서 $1$, $x\ge 0$ 에서 $0$ 이다. 시간이 흐르면 $1$ 인 왼쪽 부분이 오른쪽으로 밀려 들어가고, 그 경계의 위치가 $M_t$ 의 위치다.

# 정의

## 분지 Brown 운동

입자 하나가 원점에서 표준 Brown 운동으로 움직인다. 각 입자는 평균 $1$ 인 지수분포를 따르는 시간 동안 살고, 죽는 순간 그 자리에 두 입자를 남긴다. 새 입자들은 서로 독립으로 같은 규칙을 따른다. 이렇게 만든 입자 위치의 모음 $\lbrace X_i(t)\rbrace$ 을 **분지 Brown 운동** 이라 한다. 시간 $t$ 의 입자 수를 $N(t)$, 맨 앞 입자의 위치를 $M_t=\max_iX_i(t)$ 로 쓴다.

## F-KPP 방정식

다음 방정식을 **F-KPP 방정식(Fisher–Kolmogorov–Petrovsky–Piskunov equation)** 이라 한다.

$$
\partial_tu=\frac12\partial_x^2u+u(1-u)
$$

$u(t,x)=w(x-ct)$ 꼴의 해를 속도 $c$ 의 **진행파(traveling wave)** 라 한다. 여기서 $w$ 는 $w(-\infty)=1$, $w(+\infty)=0$ 인 함수다. 직관 절의 $u(t,x)=\mathbb P\lbrack M_t\gt x\rbrack$ 가 시간이 지나며 다가가는 꼴이 진행파다.

# 성질

## McKean 표현

정리(McKean)[^1]. $u(t,x)=\mathbb P\lbrack M_t\gt x\rbrack$ 는 F-KPP 방정식의 해이고, 처음 조건은 $x\lt 0$ 에서 $1$, $x\ge 0$ 에서 $0$ 이다.

증명은 직관 절의 첫 갈라짐 분해를 [Feynman–Kac 공식](feynman-kac.md)의 꼴로 적분 방정식으로 쓰는 것이다. 더 일반적으로 $f\colon\mathbb R\to\lbrack 0,1\rbrack$ 에 대해 모든 입자에서 $f$ 값을 곱한 것의 기댓값을 생각한다.

$$
\begin{aligned}
v(t,x)&=\mathbb E\Bigl\lbrack\prod_if(x-X_i(t))\Bigr\rbrack\cr
\partial_tv&=\frac12\partial_x^2v+v^2-v
\end{aligned}
$$

$f$ 를 음이 아닌 수에서 $1$, 음수에서 $0$ 으로 잡으면 $v$ 는 모든 입자가 $x$ 이하일 확률 $1-u$ 이고, 이 식이 $u$ 의 F-KPP 방정식으로 바뀐다.

## 진행파의 속도

정리(Kolmogorov–Petrovsky–Piskunov, Fisher)[^2][^3]. 속도 $c$ 의 진행파는 $c\ge\sqrt 2$ 일 때만 있고, 그때 평행이동을 빼면 하나뿐이다.

$\sqrt 2$ 는 직관 절에서 맨 앞 입자의 속도로 나온 값이다. 진행파의 앞쪽 꼬리에서 $u$ 가 작으면 $u(1-u)\approx u$ 이므로 방정식이 선형 방정식 $\partial_tu=\frac12\partial_x^2u+u$ 가 된다. 여기에 지수 꼴 $u=e^{-\lambda(x-ct)}$ 를 넣으면 양변이 $u$ 의 배수가 되고, 계수를 맞추면 $c$ 가 나온다.

$$
\begin{aligned}
\lambda c\thinspace u&=\tfrac12\lambda^2u+u\cr
c&=\frac\lambda2+\frac1\lambda
\end{aligned}
$$

이 값은 $\lambda=\sqrt 2$ 에서 가장 작고 그 최솟값이 $\sqrt 2$ 다. 예를 들어 $\lambda=1$ 이면 $c=1.5$, $\lambda=2$ 이면 $c=1.5$ 로 모두 $\sqrt2\approx1.414$ 보다 크다.

## Bramson 보정

정리(Bramson)[^4]. 맨 앞 입자의 중심 위치를 다음으로 두고, $w$ 를 속도 $\sqrt 2$ 의 진행파라 하자.

$$
m(t)=\sqrt 2\thinspace t-\frac{3}{2\sqrt 2}\log t
$$

$w$ 의 평행이동 하나를 맞춘 뒤, $t\to\infty$ 일 때 $x$ 에 대해 고르게 다음이 성립한다.

$$
u(t,x+m(t))\to w(x)
$$

$u(t,x+m(t))$ 는 $M_t-m(t)$ 가 $x$ 를 넘을 확률이므로, 이것은 $M_t-m(t)$ 가 분포수렴한다는 뜻이다. 맨 앞 입자는 $\sqrt 2\thinspace t$ 보다 $\frac{3}{2\sqrt 2}\log t$ 만큼 뒤처진다. 분지 무작위 걷기의 경계 보정 $\frac{3}{2\theta^\ast}\log n$ 에서 $\theta^\ast=\sqrt 2$ 인 경우다.

## 극한 분포

다음 합을 **미분 martingale(derivative martingale)** 이라 한다.

$$
Z_t=\sum_i(\sqrt 2\thinspace t-X_i(t))e^{\sqrt 2X_i(t)-2t}
$$

각 입자에 앞선 정도를 나타내는 무게 $e^{\sqrt 2X_i(t)-2t}$ 를 주고, 속도 $\sqrt2$ 의 선에서 떨어진 거리 $\sqrt 2\thinspace t-X_i(t)$ 를 곱해 더한 것이다.

정리(Lalley–Sellke)[^5]. $Z_t$ 는 거의 확실하게 양수 $Z$ 로 수렴하고, 어떤 상수 $C\gt 0$ 에 대해 다음이 성립한다.

$$
\lim_{t\to\infty}\mathbb P\lbrack M_t-m(t)\le x\rbrack=\mathbb E\bigl\lbrack\exp(-CZe^{-\sqrt 2x})\bigr\rbrack
$$

$Z$ 를 고정하면 오른쪽은 [극값 분포](extreme-value-distributions.md)의 Gumbel 분포를 $\log(CZ)/\sqrt 2$ 만큼 옮긴 것이다. 그래서 극한은 무작위로 옮긴 Gumbel 분포이고, 옮기는 양은 초기의 요동이 정한다.

# 활용

- 유리한 유전자의 확산. Fisher 는 1차원 서식지에서 유리한 돌연변이 유전자의 빈도가 F-KPP 방정식을 따라 속도 $\sqrt 2$ 의 파동으로 퍼진다고 보았다[^3]. 분지 Brown 운동은 개체 하나하나의 계보로 이 파동을 나타낸다.
- 2차원 이산 Gauss 자유장의 최댓값. 상자 크기 $N$ 의 2차원 이산 Gauss 자유장(discrete Gaussian free field)의 최댓값도 $\log N$ 에 비례하는 주항보다 $\log\log N$ 에 비례하는 양만큼 뒤처지고, 그 차이를 빼면 무작위로 옮긴 Gumbel 분포로 수렴한다. 증명은 상관이 로그로 줄어드는 장을 분지 무작위 걷기와 비교한다[^6].

[^1]: H. P. McKean, *Application of Brownian motion to the equation of Kolmogorov–Petrovskii–Piskunov*, Comm. Pure Appl. Math. **28** (1975), 323–331.

[^2]: A. Kolmogorov, I. Petrovsky, N. Piskunov, *Étude de l'équation de la diffusion avec croissance de la quantité de matière et son application à un problème biologique*, Bull. Univ. Moscou, Sér. Internat. A **1** (1937), 1–26.

[^3]: R. A. Fisher, *The wave of advance of advantageous genes*, Ann. Eugenics **7** (1937), 355–369.

[^4]: M. Bramson, *Maximal displacement of branching Brownian motion*, Comm. Pure Appl. Math. **31** (1978), 531–581. M. Bramson, *Convergence of solutions of the Kolmogorov equation to travelling waves*, Mem. Amer. Math. Soc. **44** (1983), no. 285.

[^5]: S. P. Lalley, T. Sellke, *A conditional limit theorem for the frontier of a branching Brownian motion*, Ann. Probab. **15** (1987), 1052–1061.

[^6]: M. Bramson, J. Ding, O. Zeitouni, *Convergence in law of the maximum of the two-dimensional discrete Gaussian free field*, Comm. Pure Appl. Math. **69** (2016), 62–123.

# 연관 문서

## 선수지식

- [분지 무작위 걷기](branching-random-walk.md)
- [Brown 운동](brownian-motion.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
