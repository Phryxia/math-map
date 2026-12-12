# 분리 부등식

# 개요

**분리 부등식(decoupling inequality)** 은 Fourier 변환이 휘어진 곡면 근처에 놓인 함수를, 곡면을 작은 조각으로 나눈 성분들의 크기만으로 위에서 누르는 부등식이다. 지수합 $\sum\_{k=1}^{N}e^{2\pi i(kx+k^2t)}$ 의 여섯제곱 평균은 $1$ 부터 $N$ 까지의 정수를 세 개씩 두 묶음 고를 때 합도 같고 제곱의 합도 같은 경우의 개수다. 각 항의 크기가 $1$ 이라 합의 크기는 $N$ 이하이고, 여기서 얻는 상한 $N^6$ 은 실제 개수와 거리가 멀다.

분리 부등식은 진동수 $(k,k^2)$ 들이 포물선 위에 있다는 것만으로 이 평균을 $N^{3+\varepsilon}$ 이하로 누른다.

# 직관

$S(x,t)=\sum\_{k=1}^{N}e^{2\pi i(kx+k^2t)}$ 의 $\lvert S\rvert^6=S^3\thinspace\overline S^3$ 을 전개하면 각 항은 정수 $m,m'$ 에 대한 $e^{2\pi i(mx+m't)}$ 꼴이다. 이것을 $\lbrack 0,1\rbrack^2$ 에서 적분하면 $m=m'=0$ 일 때 $1$, 그 밖에서는 $0$ 이므로 지수가 $0$ 인 항만 남는다. 그래서 적분값은 다음 연립방정식의 해 가운데 여섯 수가 모두 $1$ 부터 $N$ 까지의 정수인 것의 개수 $J(N)$ 이다.

$$
x_1+x_2+x_3=y_1+y_2+y_3,\qquad x_1^2+x_2^2+x_3^2=y_1^2+y_2^2+y_3^2
$$

$(y\_1,y\_2,y\_3)$ 이 $(x\_1,x\_2,x\_3)$ 의 순서만 바꾼 해만 세도 $N^3$ 개쯤이므로 $J(N)\ge N^3$ 이다.

직접 세면 $N=10,20,40$ 에서 $J(N)=5788,\thinspace 56504,\thinspace 534136$ 이다. $N$ 이 두 배가 될 때 $J(N)$ 은 약 $2^3$ 배 남짓 늘고, $J(N)/N^3$ 은 $5.79$, $7.06$, $8.35$ 로 천천히 자란다. 항마다 크기 $1$ 을 더한 상한 $N^6$ 은 $N=40$ 에서 $4\times 10^9$ 이라 실제 값보다 만 배 가까이 크다.

상한을 $N^3$ 근처로 내리려면 항들이 서로 상쇄된다는 것을 써야 한다. 진동수 $(k,k^2)$ 는 포물선 위에 있어 어느 세 점도 한 직선에 있지 않고, 이 휘어짐 때문에 항들이 큰 값을 함께 내는 점 $(x,t)$ 가 드물다. 분리 부등식은 이 휘어짐을 $L^p$ 노름의 부등식 하나로 적는다.

# 정의

## 포물면 근방과 조각

$n\ge 2$ 이고 $0\lt\delta\le 1$ 이다. $\mathbb R^n$ 의 포물면 조각 $P=\lbrace(\xi,\lvert\xi\rvert^2):\xi\in\lbrack 0,1\rbrack^{n-1}\rbrace$ 의 $\delta$ 근방을 $N\_\delta$ 라 한다. $\lbrack 0,1\rbrack^{n-1}$ 을 한 변이 $\delta^{1/2}$ 인 정육면체 $\tau$ 로 나누고, $\tau$ 위에 놓인 $N\_\delta$ 의 부분을 **조각(cap)** $\theta$ 라 한다. 조각 하나는 크기가 대략 $\delta^{1/2}\times\cdots\times\delta^{1/2}\times\delta$ 인 납작한 판이고, 조각의 개수는 약 $\delta^{-(n-1)/2}$ 이다.

[Fourier 변환](fourier-transform.md)의 받침이 $N\_\delta$ 에 있는 함수 $f$ 에 대해 $f\_\theta$ 는 $\hat f$ 를 $\theta$ 로 제한한 것의 역변환이고, $f=\sum\_\theta f\_\theta$ 다.

## 분리 상수

다음 부등식이 받침이 $N\_\delta$ 에 있는 모든 $f$ 에 대해 성립하는 가장 작은 $C$ 를 **분리 상수(decoupling constant)** $\mathrm{Dec}(\delta,p)$ 라 한다.

$$
\Vert f\Vert_{L^p(\mathbb R^n)}\le C\Bigl(\sum_\theta\Vert f_\theta\Vert_{L^p(\mathbb R^n)}^2\Bigr)^{1/2}
$$

조각 개수를 $K$ 라 하자. 노름의 삼각부등식과 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 차례로 쓰면 다음이 된다.

$$
\begin{aligned}
\Vert f\Vert_{L^p}&\le\sum_\theta\Vert f_\theta\Vert_{L^p}\cr
&\le K^{1/2}\Bigl(\sum_\theta\Vert f_\theta\Vert_{L^p}^2\Bigr)^{1/2}
\end{aligned}
$$

$K$ 가 약 $\delta^{-(n-1)/2}$ 이므로 $C$ 를 그 제곱근 $\delta^{-(n-1)/4}$ 로 잡을 수 있다. 분리 부등식은 이보다 훨씬 작은 $C$ 로 성립한다는 진술이다. 직관 절은 $n=2$ 이고, 진동수 $(k/N,k^2/N^2)$ 가 $\delta=N^{-2}$ 의 조각마다 하나씩 들어가도록 축척을 바꾼 경우다.

# 성질

## Bourgain–Demeter 정리

$2\le p\le 2(n+1)/(n-1)$ 이면 모든 $\varepsilon\gt 0$ 에 대해 다음이 성립한다.[^1]

$$
\mathrm{Dec}(\delta,p)\le C_\varepsilon\thinspace\delta^{-\varepsilon}
$$

$p\ge 2(n+1)/(n-1)$ 이면 다음이 성립한다.

$$
\mathrm{Dec}(\delta,p)\le C_\varepsilon\thinspace\delta^{-(n-1)/4+(n+1)/(2p)-\varepsilon}
$$

이 지수는 $\varepsilon$ 을 빼고 최선이다. 임계 지수 $p\_c=2(n+1)/(n-1)$ 를 넣으면 $(n+1)/(2p\_c)=(n-1)/4$ 라서 둘째 식의 지수가 $-\varepsilon$ 이 되므로 두 식이 같아지고, $p=\infty$ 에서 자명한 상수 $\delta^{-(n-1)/4}$ 가 된다.

증명의 요지. 포물면의 조각을 늘이면 다시 포물면이 되는 포물 축척(parabolic rescaling)으로 작은 조각의 분리를 큰 조각의 분리로 옮긴다. 진동수가 서로 다른 방향에 놓인 성분들의 곱은 [다중선형 Kakeya 부등식](multilinear-kakeya.md)으로 누르고, 이 두 단계를 축척마다 되풀이해 $\delta^{-\varepsilon}$ 을 얻는다.

## 지수합

직관 절의 꼴로 축척을 바꾸면, 임의의 복소수 $a\_k$ 와 $2\le p\le 6$ 에 대해 다음이 나온다.[^1]

$$
\Bigl\Vert\sum_{k=1}^{N}a_ke^{2\pi i(kx+k^2t)}\Bigr\Vert_{L^p(\lbrack 0,1\rbrack^2)}\le C_\varepsilon N^{\varepsilon}\Bigl(\sum_{k=1}^{N}\lvert a_k\rvert^2\Bigr)^{1/2}
$$

$a\_k=1$, $p=6$ 이면 좌변은 $J(N)^{1/6}$ 이고 우변은 $C\_\varepsilon N^{\varepsilon}N^{1/2}$ 이다. 양변을 여섯제곱하고 $6\varepsilon$ 을 다시 $\varepsilon$ 으로 부르면 $J(N)\le C\_\varepsilon N^{3+\varepsilon}$ 이다. $J(N)$ 은 $N^3\log N$ 의 상수배로 자라므로 이 지수에서 $N^\varepsilon$ 을 없앨 수 없다. 직관 절의 $J(N)/N^3$ 이 천천히 자라는 것이 이 로그다.

## 모멘트 곡선

포물면 대신 모멘트 곡선 $t\mapsto(t,t^2,\dots,t^k)$ 의 근방에서 같은 꼴의 분리 부등식이 $2\le p\le k(k+1)$ 에서 $\delta^{-\varepsilon}$ 손실로 성립한다.[^2] 위의 지수합 꼴로 옮기면 [Vinogradov 평균값 정리](vinogradov-mean-value.md)의 주 추측이 모든 $k$ 에서 나온다.

$$
J_{s,k}(X)\le C_\varepsilon\bigl(X^{s+\varepsilon}+X^{2s-k(k+1)/2+\varepsilon}\bigr)
$$

# 활용

- Vinogradov 평균값 정리. Bourgain, Demeter, Guth 가 모멘트 곡선의 분리 부등식으로 $k\ge 4$ 의 주 추측을 증명했고, [Waring 문제](waring-problem.md)의 원법에서 지수합의 평균을 누르는 데 쓴다.
- 주기 [Schrödinger 방정식](schrodinger-equation.md). 원환면 위의 해는 진동수 $(k,\lvert k\rvert^2)$ 의 지수합이므로, 분리 부등식이 원환면 위의 [Strichartz 추정](strichartz-estimates.md)을 $N^\varepsilon$ 손실로 준다.
- [Fourier 제한 추측](fourier-restriction-conjecture.md)과 국소 평활화. 제곱 함수 대신 $\ell^2$ 합으로 성분을 모으는 꼴이라 파동 방정식의 국소 평활화 추정에 쓰인다.
- 격자점 세기. 원이나 구 위의 격자점에서 만든 지수합의 $L^p$ 평균을 눌러 격자점의 분포와 고윳함수의 노름을 다룬다.

[^1]: J. Bourgain and C. Demeter, "The proof of the ℓ² decoupling conjecture", *Annals of Mathematics* 182 (2015), 351–389.
[^2]: J. Bourgain, C. Demeter, and L. Guth, "Proof of the main conjecture in Vinogradov's mean value theorem for degrees higher than three", *Annals of Mathematics* 184 (2016), 633–682.

# 연관 문서

## 선수지식

- [Fourier 제한 추측](fourier-restriction-conjecture.md)
- [Vinogradov 평균값 정리](vinogradov-mean-value.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #number_theory #functional_analysis
