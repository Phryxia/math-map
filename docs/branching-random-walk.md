# 분지 무작위 걷기

# 개요

**분지 무작위 걷기(branching random walk)** 는 [분지과정](branching-processes.md)의 개체마다 수직선 위의 위치를 주고, 자식이 부모의 위치에서 무작위로 옮겨 가게 한 모형이다. 한 세대마다 모든 개체가 둘로 갈라지고 두 자식이 각자 부모 위치에서 표준정규분포를 따르는 거리만큼 옮겨 가면, $n$ 세대 뒤에는 $2^n$ 개체가 수직선에 흩어진다. 이때 가장 오른쪽 개체가 어디에 있는지를 묻는다.

개체마다 위치에 따라 지수 무게를 주어 더한 값을 martingale 로 만들고, 그 극한이 양수가 되는 범위를 정하면 개체가 실제로 도달하는 위치가 나온다.

# 직관

$n$ 세대의 개체 하나를 골라 뿌리에서 그 개체까지 가계를 따라 내려가면, 그 개체의 위치는 독립인 표준정규 이동 $n$ 개의 합이므로 평균 $0$, 분산 $n$ 인 [정규분포](normal-distribution.md)를 따른다. 개체는 $2^n$ 명이므로 위치가 $an$ 이상인 개체 수의 기댓값은 $2^n$ 에 그 확률을 곱한 것이고, [대편차 원리](large-deviations.md)로 다음 규모다.

$$
2^n\thinspace\mathbb P\lbrack N(0,n)\ge an\rbrack=e^{n(\log 2-a^2/2)+o(n)}
$$

$N(0,n)$ 을 $\sqrt n$ 으로 나누면 표준정규이므로 확률은 $\mathbb P\lbrack N(0,1)\ge a\sqrt n\rbrack$ 이고, 표준정규의 꼬리는 $e^{-t^2/2}$ 규모여서 $t=a\sqrt n$ 을 넣으면 $e^{-na^2/2}$ 규모다. 여기에 $2^n=e^{n\log 2}$ 을 곱한 것이 위 식이다.

$a\gt\sqrt{2\log 2}$ 이면 이 기댓값이 $0$ 으로 가므로 그런 개체가 하나라도 있을 확률도 $0$ 으로 간다. 그래서 가장 오른쪽 개체의 위치는 $\sqrt{2\log 2}\thinspace n\approx 1.177n$ 을 크게 넘지 못한다.

$a\lt\sqrt{2\log 2}$ 이면 기댓값은 지수적으로 커진다. 그러나 기댓값이 크다는 것만으로는 그런 개체가 실제로 있다고 할 수 없다. 드물게 운 좋은 가계 하나가 큰 기댓값을 혼자 만들 수 있기 때문이다. 위치 $an$ 근처의 개체 수가 기댓값 규모로 실제로 자라는지를 보아야 하고, 이것은 [Kesten–Stigum 정리](kesten-stigum-theorem.md)가 개체 수 전체에 대해 보인 것을 위치별로 보이는 일이다.

위치별로 세는 대신 개체 $u$ 마다 위치 $V(u)$ 에 따라 무게 $e^{\theta V(u)}$ 를 주어 더한다. 위치 $an$ 근처 개체들의 무게 합은 기댓값으로 개체 수 $e^{n(\log 2-a^2/2)}$ 에 무게 $e^{\theta an}$ 을 곱한 $e^{n(\theta a+\log 2-a^2/2)}$ 규모이고, 지수를 $a$ 로 미분한 $\theta-a$ 가 $0$ 인 $a=\theta$ 에서 지수가 가장 크다. 그래서 $\theta$ 를 정하면 무게 합의 대부분은 위치 $\theta n$ 근처의 개체가 만든다. 이 합을 기댓값으로 나눈 것의 극한이 양수이면 위치 $\theta n$ 근처에 개체가 기댓값 규모로 실제로 있다.

# 정의

## 분지 무작위 걷기

각 개체는 자식의 수와 자식들이 부모 위치에서 옮겨 가는 거리를 한 묶음으로 받는다. 이 묶음은 모든 개체에서 같은 분포를 따르고 개체끼리 독립이다. 뿌리의 위치는 $0$ 이고, 자식의 위치는 부모의 위치에 옮겨 간 거리를 더한 것이다. 이렇게 정한 위치 $V(u)$ 의 모음을 **분지 무작위 걷기** 라 한다. 개체 $u$ 의 세대를 $\vert u\vert$ 로 쓰고, 개체 수만 보면 Galton–Watson 과정이다. 평균 자식 수 $m$ 은 $1\lt m\lt\infty$ 라 한다.

직관 절의 예에서는 자식이 늘 둘이고 두 거리가 독립인 표준정규분포를 따른다.

## 로그 Laplace 변환

첫 세대의 위치로 다음 함수를 정의한다.

$$
\psi(\theta)=\log\mathbb E\Bigl\lbrack\sum_{\vert u\vert=1}e^{\theta V(u)}\Bigr\rbrack
$$

이 함수를 분지 무작위 걷기의 **로그 Laplace 변환(log-Laplace transform)** 이라 한다. 첫 세대 개체들의 위치에 놓인 점들의 기대 측도에 양쪽 [Laplace 변환](laplace-transform.md)을 하고 로그를 취한 것이다. 직관 절의 예에서는 자식 둘이 각각 $\mathbb E\lbrack e^{\theta X}\rbrack=e^{\theta^2/2}$ 를 주므로 합의 기댓값이 $2e^{\theta^2/2}$ 이고 $\psi(\theta)=\log 2+\theta^2/2$ 다. $\theta=0$ 이면 합이 첫 세대 개체 수이므로 $\psi(0)=\log m\gt 0$ 이다.

## 덧셈 martingale

$\psi(\theta)$ 가 유한한 $\theta$ 마다 다음 값을 정의한다.

$$
W_n(\theta)=\sum_{\vert u\vert=n}e^{\theta V(u)-n\psi(\theta)}
$$

이것을 **덧셈 martingale(additive martingale)** 이라 한다. 각 개체의 자식들이 서로 독립인 같은 분포를 따르므로 $\mathbb E\lbrack W_{n+1}(\theta)\mid\mathcal F_n\rbrack=W_n(\theta)$ 이다. 세대 $n+1$ 의 개체를 부모 $u$ 와 그 자식 $v$ 로 나눠 쓰면, 자식들이 옮겨 간 거리의 무게 합은 $\mathcal F_n$ 과 독립이고 기댓값이 $e^{\psi(\theta)}$ 다.

$$
\begin{aligned}
\mathbb E\lbrack W_{n+1}(\theta)\mid\mathcal F_n\rbrack&=\sum_{\vert u\vert=n}e^{\theta V(u)-(n+1)\psi(\theta)}\cdot e^{\psi(\theta)}\cr
&=W_n(\theta)
\end{aligned}
$$

그래서 $W_n(\theta)$ 는 평균이 $1$ 인 음이 아닌 [martingale](martingales.md)이다. 따라서 거의 확실하게 극한 $W(\theta)$ 가 있다. $\theta=0$ 이면 $W_n(0)=Z_n/m^n$ 이고 Kesten–Stigum 정리의 martingale 과 같다.

$n$ 세대에서 가장 오른쪽 개체의 위치를 $M_n=\max_{\vert u\vert=n}V(u)$ 로 쓴다.

# 성질

## 가장 오른쪽 개체의 속도

정리(Hammersley, Kingman, Biggins)[^1][^2]. 어떤 $\theta\gt 0$ 에서 $\psi(\theta)\lt\infty$ 이면 생존 사건에서 거의 확실하게 다음이 성립한다.

$$
\begin{aligned}
\lim_{n\to\infty}\frac{M_n}{n}&=v\cr
v&=\inf_{\theta\gt 0}\frac{\psi(\theta)}{\theta}
\end{aligned}
$$

직관 절의 예에서 $\psi(\theta)/\theta=\log 2/\theta+\theta/2$ 이고, 이것을 미분한 $-\log 2/\theta^2+1/2$ 가 $0$ 인 $\theta^\ast=\sqrt{2\log 2}$ 에서 가장 작다. 그때 $\log 2/\theta^\ast=\theta^\ast/2$ 이므로 $v=\theta^\ast/2+\theta^\ast/2=\sqrt{2\log 2}$ 로 직관 절의 문턱과 같다.

상계는 직관 절의 계산이다. $e^{\theta M_n}$ 은 합 $\sum_{\vert u\vert=n}e^{\theta V(u)}$ 이하이고, 이 합은 $W_n(\theta)e^{n\psi(\theta)}$ 이어서 기댓값이 $e^{n\psi(\theta)}$ 다. [Markov 부등식](markov-inequality.md)에 $x=\psi(\theta)/\theta+\varepsilon$ 을 넣는다.

$$
\begin{aligned}
\mathbb P\lbrack M_n\ge nx\rbrack&\le e^{-\theta nx}e^{n\psi(\theta)}\cr
&=e^{-\theta\varepsilon n}
\end{aligned}
$$

이 확률들의 합이 유한하므로 [Borel–Cantelli 보조정리](borel-cantelli.md)로 결국 $M_n\le n(\psi(\theta)/\theta+\varepsilon)$ 이다. 하계는 $a\lt v$ 를 잡고 $k$ 세대마다 위치가 $ak$ 이상 오른 후손만 남겨 새 Galton–Watson 과정을 만든다. $k$ 가 크면 이 과정의 평균 자식 수가 $1$ 보다 커서 양의 확률로 살아남는다.

## Biggins 정리

정리(Biggins 정리, Biggins' martingale convergence theorem)[^3]. $\theta\gt 0$ 에서 $\psi$ 가 유한하고 미분가능하다고 하자. 다음 두 조건이 모두 성립하면 $\mathbb E\lbrack W(\theta)\rbrack=1$ 이고, 거의 확실하게 $\lbrace W(\theta)\gt 0\rbrace$ 은 생존 사건과 같다.

- $\mathbb E\lbrack W_1(\theta)\log^+W_1(\theta)\rbrack\lt\infty$
- $\theta\psi'(\theta)\lt\psi(\theta)$

둘 가운데 하나라도 성립하지 않으면 $W(\theta)=0$ 이 거의 확실하게 성립한다.

직관 절의 예에서 $W_1(\theta)$ 는 모든 적률이 유한하므로 첫 조건이 늘 성립한다. $\psi'(\theta)=\theta$ 이므로 둘째 조건은 $\theta^2\lt\log 2+\theta^2/2$ 이고, 양변에서 $\theta^2/2$ 를 빼면 $\theta^2\lt 2\log 2$, 곧 $\theta\lt\theta^\ast$ 다. 무게 합을 주로 이루는 개체의 위치 $\psi'(\theta)n=\theta n$ 이 속도 $vn$ 보다 앞이면 그 자리에 개체가 없으므로 극한이 $0$ 이다.

## 증명의 요지

증명은 Kesten–Stigum 정리의 크기 치우친 나무를 따른다[^4]. 세대 $n$ 까지 보아 $P$ 에 $W_n(\theta)$ 를 곱한 확률측도 $Q$ 는 줄기(spine) 하나를 가진 나무의 분포다. $Q$ 에서 줄기 위 개체의 위치 $V(w_n)$ 은 한 걸음 평균이 $\psi'(\theta)$ 인 무작위 걷기다. 줄기의 한 걸음은 첫 세대의 이동 $x$ 를 무게 $e^{\theta x-\psi(\theta)}$ 로 고른 것이므로, 그 평균은 $\mathbb E\lbrack\sum_{\vert u\vert=1}V(u)e^{\theta V(u)}\rbrack/e^{\psi(\theta)}$ 이고 이것이 $\psi$ 를 미분한 값이다. 직관 절의 예에서는 $\psi'(\theta)=\theta$ 다.

줄기 개체 하나의 무게만 보아도 $W_n(\theta)\ge e^{\theta V(w_n)-n\psi(\theta)}$ 이고, 지수는 대략 $n(\theta\psi'(\theta)-\psi(\theta))$ 다. 이것이 양수이거나 $0$ 이면 $Q$ 에서 $\limsup_n W_n(\theta)=\infty$ 이므로 $P$ 에서 $W(\theta)=0$ 이다.

$\theta\psi'(\theta)\lt\psi(\theta)$ 이면 줄기의 무게는 지수적으로 줄어든다. 줄기 밖의 형제가 만드는 부분은 평균이 $1$ 인 원래 martingale 이므로, $W_n(\theta)$ 의 조건부 기댓값은 $k$ 세대 줄기의 무게와 $k$ 세대 형제의 첫 세대 무게를 곱해 $k$ 에 대해 더한 것으로 누를 수 있다. $L\log L$ 조건이 형제 무게의 로그 적률을 유한하게 하므로 Borel–Cantelli 보조정리로 이 합이 유한하다. [Radon–Nikodym 정리](radon-nikodym.md)의 분해로 $\mathbb E\lbrack W(\theta)\rbrack=1$ 이다.

## 경계에서의 보정

$\theta=\theta^\ast$ 에서는 $W(\theta^\ast)=0$ 이고, $M_n$ 은 $vn$ 보다 로그만큼 뒤처진다. 적당한 적률 조건에서 다음이 성립한다[^5][^6].

$$
M_n=vn-\frac{3}{2\theta^\ast}\log n+O_P(1)
$$

이동 거리의 분포가 격자에 놓이지 않으면 $M_n-vn+\frac{3}{2\theta^\ast}\log n$ 은 무작위로 옮긴 Gumbel 분포([극값 분포](extreme-value-distributions.md))로 분포수렴한다[^7].

# 활용

- [분지 Brown 운동](branching-brownian-motion.md). 이동을 [Brown 운동](brownian-motion.md)으로 바꾼 연속 시간판이다. 가장 오른쪽 입자의 위치의 분포가 F-KPP 방정식(Fisher–Kolmogorov–Petrovsky–Piskunov equation)의 진행파 해를 따르고[^8], 속도가 $\sqrt 2$ 이고 로그 보정이 $\frac{3}{2\sqrt 2}\log t$ 다[^9].
- [무작위 이진 탐색 트리](random-binary-search-trees.md)의 높이. 무작위 순서로 $n$ 개의 키를 넣은 이진 탐색 트리의 높이는 확률적으로 $c\log n$ 이고, $c\approx 4.311$ 은 $c\log(2e/c)=1$ 의 해다. 각 마디의 깊이를 분지 무작위 걷기의 위치로 보고 가장 오른쪽 개체의 속도 정리를 적용해 얻는다[^10].
- 무작위 나무 위의 방향 중합체(directed polymer on a disordered tree). $W_n(\theta)$ 는 역온도 $\theta$ 의 정규화된 분배함수이고, $\theta^\ast$ 에서 극한이 양수에서 $0$ 으로 바뀌는 상전이가 Biggins 정리의 둘째 조건이다[^11].
- [다형 분지과정](multitype-branching-processes.md). 개체의 형을 위치 대신 붙인 모형이고, 여러 형의 Kesten–Stigum 정리가 같은 줄기 측도변환으로 증명된다.

[^1]: J. M. Hammersley, *Postulates for subadditive processes*, Ann. Probab. **2** (1974), 652–680. J. F. C. Kingman, *The first birth problem for an age-dependent branching process*, Ann. Probab. **3** (1975), 790–801.

[^2]: J. D. Biggins, *Chernoff's theorem in the branching random walk*, J. Appl. Probab. **14** (1977), 630–636.

[^3]: J. D. Biggins, *Martingale convergence in the branching random walk*, J. Appl. Probab. **14** (1977), 25–37.

[^4]: R. Lyons, *A simple path to Biggins' martingale convergence for branching random walk*, in Classical and Modern Branching Processes, IMA Vol. Math. Appl. **84**, Springer (1997), 217–221.

[^5]: Y. Hu, Z. Shi, *Minimal position and critical martingale convergence in branching random walks, and directed polymers on disordered trees*, Ann. Probab. **37** (2009), 742–789.

[^6]: L. Addario-Berry, B. Reed, *Minima in branching random walks*, Ann. Probab. **37** (2009), 1044–1079.

[^7]: E. Aïdékon, *Convergence in law of the minimum of a branching random walk*, Ann. Probab. **41** (2013), 1362–1426.

[^8]: H. P. McKean, *Application of Brownian motion to the equation of Kolmogorov–Petrovskii–Piskunov*, Comm. Pure Appl. Math. **28** (1975), 323–331.

[^9]: M. Bramson, *Maximal displacement of branching Brownian motion*, Comm. Pure Appl. Math. **31** (1978), 531–581.

[^10]: L. Devroye, *A note on the height of binary search trees*, J. ACM **33** (1986), 489–498.

[^11]: B. Derrida, H. Spohn, *Polymers on disordered trees, spin glasses, and traveling waves*, J. Stat. Phys. **51** (1988), 817–840.

# 연관 문서

## 선수지식

- [Kesten–Stigum 정리](kesten-stigum-theorem.md)
- [대편차 원리](large-deviations.md)

## 더 알아보기

- [분지 Brown 운동](branching-brownian-motion.md)
- [무작위 이진 탐색 트리](random-binary-search-trees.md)

#probability #combinatorics #analysis
