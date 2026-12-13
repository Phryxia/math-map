# 국소 시간

# 개요

**국소 시간(local time)** 은 [Brown 운동](brownian-motion.md)이 한 점에 머문 시간을 재는 양이다. $0$ 에 벽을 세우고 Brown 운동을 그 벽에서 튕기게 하면 입자의 위치 $\lvert B_t\rvert$ 의 평균은 $\sqrt{2t/\pi}$ 로 늘어난다. 입자가 벽에서 떨어져 있는 동안은 평균이 늘지 않는데, 입자가 벽에 닿아 있는 시각을 모두 모아도 길이가 $0$ 이다. 국소 시간은 벽 근처 폭 $2\varepsilon$ 의 띠에 머문 시간을 $2\varepsilon$ 로 나눈 값의 극한으로 이 시간을 재고, $\lvert B_t\rvert$ 를 확률적분과 국소 시간의 합으로 쓴다.

# 직관

$B$ 를 $0$ 에서 출발한 표준 Brown 운동이라 하자. $B_t$ 는 [정규분포](normal-distribution.md) $N(0,t)$ 를 따르므로 $\mathbb E\lvert B_t\rvert=\sqrt{2t/\pi}$ 이고, 이 값은 $t$ 에 따라 늘어난다. $B$ 가 양수인 동안 $\lvert B\rvert$ 는 $B$ 와 같이 움직이고, 음수인 동안 $-B$ 와 같이 움직인다. 두 경우 모두 평균을 바꾸지 않는 움직임이므로, 평균이 늘어나는 일은 $B$ 가 $0$ 에 있을 때 생긴다.

$B$ 가 $0$ 에 있는 시각을 모은 집합의 길이를 재면 기댓값이 다음과 같다.

$$
\mathbb E\int_0^t\mathbf 1_{\lbrace B_s=0\rbrace}\thinspace ds=\int_0^t\Pr\lbrack B_s=0\rbrack\thinspace ds=0
$$

길이로는 이 시간이 $0$ 이어서 평균의 증가를 설명하지 못한다. 그래서 $0$ 을 폭 $2\varepsilon$ 의 띠 $(-\varepsilon,\varepsilon)$ 로 넓혀 그 띠에 머문 시간을 재고 $2\varepsilon$ 로 나눈다.

$\lvert x\rvert$ 는 $0$ 에서 꺾여 [Itô 적분](ito-integral.md)의 Itô 공식을 바로 쓸 수 없다. 꺾인 곳을 포물선으로 바꾼 함수를 쓴다.

$$
f_\varepsilon(x)=\begin{cases}\dfrac{x^2}{2\varepsilon}+\dfrac{\varepsilon}{2}, & \lvert x\rvert\lt\varepsilon\cr \lvert x\rvert, & \lvert x\rvert\ge\varepsilon\end{cases}
$$

$f_\varepsilon$ 의 도함수는 띠 안에서 $x/\varepsilon$, 띠 밖에서 $x$ 의 부호 $\mathrm{sgn}(x)$ 이고, 2계 도함수는 띠 안에서 $1/\varepsilon$, 띠 밖에서 $0$ 이다. Itô 공식에 넣으면 다음이 나온다.

$$
\begin{aligned}
f_\varepsilon(B_t)={}&f_\varepsilon(0)+\int_0^tf_\varepsilon^\prime(B_s)\thinspace dB_s+\frac12\int_0^tf_\varepsilon^{\prime\prime}(B_s)\thinspace ds\cr
={}&\frac{\varepsilon}{2}+\int_0^tf_\varepsilon^\prime(B_s)\thinspace dB_s\cr
&+\frac{1}{2\varepsilon}\int_0^t\mathbf 1_{\lbrace\lvert B_s\rvert\lt\varepsilon\rbrace}\thinspace ds
\end{aligned}
$$

첫 줄은 Itô 공식이고, 둘째 줄은 $f_\varepsilon(0)=\varepsilon/2$ 와 2계 도함수가 띠 안에서만 $1/\varepsilon$ 인 것을 넣은 결과다. 마지막 항이 띠에 머문 시간을 $2\varepsilon$ 로 나눈 값이다. $\varepsilon\to 0$ 이면 좌변은 $\lvert B_t\rvert$ 로, 확률적분은 $\int_0^t\mathrm{sgn}(B_s)\thinspace dB_s$ 로 가므로 마지막 항도 극한을 갖는다. 그 극한을 $L_t$ 로 쓰면 다음이 성립한다.

$$
\lvert B_t\rvert=\int_0^t\mathrm{sgn}(B_s)\thinspace dB_s+L_t
$$

확률적분의 기댓값은 $0$ 이므로 $\mathbb E L_t=\mathbb E\lvert B_t\rvert=\sqrt{2t/\pi}$ 다. 평균의 증가가 $L_t$ 의 평균과 같다. 이 $L_t$ 가 $0$ 에서의 국소 시간이다.

# 정의

## 점유 측도

$B$ 를 표준 Brown 운동이라 하자. 시각 $t$ 까지 $B$ 가 집합 $A$ 안에 머문 시간은 다음과 같다.

$$
\mu_t(A)=\int_0^t\mathbf 1_A(B_s)\thinspace ds
$$

$A\mapsto\mu_t(A)$ 는 실수 위의 [측도](measure.md)이고, 이것을 **점유 측도(occupation measure)** 라 한다. 직관 절의 계산은 $\mathbb E\thinspace\mu_t(\lbrace 0\rbrace)=0$ 이다. 한 점의 점유 측도는 거의 확실하게 $0$ 이고, 띠 $(-\varepsilon,\varepsilon)$ 의 점유 측도는 양수다.

## 국소 시간

점 $a$ 에서의 **국소 시간(local time)** 은 다음 극한이다.

$$
L_t^a=\lim_{\varepsilon\to 0}\frac{1}{2\varepsilon}\thinspace\mu_t\bigl((a-\varepsilon,a+\varepsilon)\bigr)
$$

극한은 $L^2$ 와 거의 확실한 수렴 두 뜻으로 존재한다. $a=0$ 이면 직관 절의 $L_t$ 이고, $\mathbb E L_t^0=\sqrt{2t/\pi}$ 다. $t\mapsto L_t^a$ 는 $L_0^a=0$ 에서 출발하는 비감소 연속함수다.

# 성질

## Tanaka 공식

모든 실수 $a$ 에 대해 다음이 성립한다. 이 등식을 **Tanaka 공식(Tanaka formula)** 이라 한다.

$$
\begin{aligned}
\lvert B_t-a\rvert={}&\lvert a\rvert+\int_0^t\mathrm{sgn}(B_s-a)\thinspace dB_s\cr
&+L_t^a
\end{aligned}
$$

첫 항은 출발점 $B_0=0$ 에서 $a$ 까지의 거리, 둘째 항은 평균을 바꾸지 않는 확률적분, 셋째 항은 $B$ 가 $a$ 를 지날 때마다 쌓이는 증가분이다.

증명의 요지는 직관 절의 계산을 $a$ 로 옮기는 것이다. $f_\varepsilon$ 의 2계 도함수는 $\pm\varepsilon$ 두 점에서만 끊기는데, $f_\varepsilon$ 를 한 번 더 매끄럽게 근사하면 Itô 공식이 그대로 성립한다. 확률적분의 수렴은 Itô 등거리에서 나온다.

$$
\begin{aligned}
\mathbb E\Bigl(\int_0^t\bigl(f_\varepsilon^\prime(B_s)-\mathrm{sgn}(B_s)\bigr)\thinspace dB_s\Bigr)^2
&=\mathbb E\int_0^t\bigl(f_\varepsilon^\prime(B_s)-\mathrm{sgn}(B_s)\bigr)^2\thinspace ds\cr
&\le\mathbb E\int_0^t\mathbf 1_{\lbrace\lvert B_s\rvert\lt\varepsilon\rbrace}\thinspace ds\cr
&\to 0
\end{aligned}
$$

첫 줄이 Itô 등거리다. 둘째 줄은 두 도함수가 띠 밖에서 같고 띠 안에서 차이가 $1$ 이하인 것을 쓴 것이다. 셋째 줄은 $\Pr\lbrack\lvert B_s\rvert\lt\varepsilon\rbrack\to0$ 이기 때문이다.

$\mathrm{sgn}(0)$ 을 어떻게 정해도 적분값은 같다. $B$ 가 $0$ 에 머문 시간의 길이가 $0$ 이기 때문이다.

$(x-a)^+$ 는 $x-a$ 와 $0$ 중 큰 쪽이고, $\tfrac12(\lvert x-a\rvert+x-a)$ 와 같다. Tanaka 공식과 $B_t-a=-a+\int_0^tdB_s$ 를 더해 반으로 나누면 양수 부분에 대해 다음이 나온다.

$$
\begin{aligned}
(B_t-a)^+={}&(-a)^+ +\int_0^t\mathbf 1_{\lbrace B_s\gt a\rbrace}\thinspace dB_s\cr
&+\frac12L_t^a
\end{aligned}
$$

적분 안은 $\tfrac12(\mathrm{sgn}(B_s-a)+1)$ 이고, 이 값은 $B_s\gt a$ 에서 $1$, $B_s\lt a$ 에서 $0$ 이다.

## 증가 시각

$t\mapsto L_t^a$ 는 $B_t=a$ 인 시각에서만 증가한다. $B_t\ne a$ 인 시각 $t$ 근처에서는 $B$ 가 작은 띠 $(a-\varepsilon,a+\varepsilon)$ 에 들어가지 않아 정의의 몫이 늘지 않는다.

$B$ 의 영점 집합 $\lbrace t:B_t=0\rbrace$ 는 길이가 $0$ 이고 고립점이 없는 닫힌 집합이다. 그래서 $t\mapsto L_t^0$ 은 [Cantor 집합](cantor-set.md) 위에서만 증가하는 Cantor 함수처럼 연속이고 비감소이며, 도함수가 거의 모든 곳에서 $0$ 이다.

## Trotter 정리와 점유 시간 공식

**Trotter 정리(Trotter's theorem)** 는 $(a,t)\mapsto L_t^a$ 가 두 변수에 대해 연속인 판본이 존재한다는 정리다[^1]. 이 판본에서 모든 비음 가측함수 $g$ 와 모든 $t$ 에 대해 다음 **점유 시간 공식(occupation time formula)** 이 거의 확실하게 성립한다.

$$
\int_0^tg(B_s)\thinspace ds=\int_{-\infty}^{\infty}g(a)\thinspace L_t^a\thinspace da
$$

$g=\mathbf 1_A$ 이면 좌변은 $\mu_t(A)$ 다. 점유 측도는 Lebesgue 측도에 대한 밀도를 갖고, 그 밀도가 $a\mapsto L_t^a$ 다. $a\mapsto L_t^a$ 는 지수가 $1/2$ 보다 작은 [Hölder 연속](holder-spaces.md) 함수다[^2].

## Itô–Tanaka 공식

$f$ 가 볼록함수이고 $D^-f$ 가 왼쪽 도함수라 하자. 볼록함수는 2계 도함수가 없을 수 있으므로, 왼쪽 도함수가 구간마다 늘어난 양을 측도 $\nu$ 로 잡아 2계 도함수 대신 쓴다. 곧 $x\lt y$ 이면 $\nu$ 가 구간 $(x,y\rbrack$ 에 주는 값은 $D^-f(y)-D^-f(x)$ 다. 그러면 다음이 성립한다. 이 등식을 **Itô–Tanaka 공식(Itô–Tanaka formula)** 이라 한다.

$$
\begin{aligned}
f(B_t)={}&f(0)+\int_0^tD^-f(B_s)\thinspace dB_s\cr
&+\frac12\int_{-\infty}^{\infty}L_t^a\thinspace\nu(da)
\end{aligned}
$$

$f(x)=\lvert x\rvert$ 이면 $\nu$ 는 $0$ 에 놓인 질량 $2$ 의 점측도이고 Tanaka 공식이 나온다. $f(x)=x^2$ 이면 $\nu(da)=2\thinspace da$ 이고, 마지막 항은 점유 시간 공식에 $g=1$ 을 넣어 $\int L_t^a\thinspace da=t$ 다. 그러면 Itô 공식의 $B_t^2=2\int_0^tB_s\thinspace dB_s+t$ 가 나온다.

## 연속 semimartingale 의 국소 시간

$X$ 가 연속 [semimartingale](semimartingales.md)이면 Tanaka 공식으로 국소 시간을 정의한다. $\mathrm{sgn}(x)$ 를 $x\gt 0$ 에서 $1$, $x\le 0$ 에서 $-1$ 로 정하면 각 $a$ 에서 다음 식의 $L_t^a(X)$ 는 $0$ 에서 출발하는 비감소 연속 과정이고, $X_t=a$ 인 시각에서만 증가한다[^2].

$$
\begin{aligned}
\lvert X_t-a\rvert={}&\lvert X_0-a\rvert+\int_0^t\mathrm{sgn}(X_s-a)\thinspace dX_s\cr
&+L_t^a(X)
\end{aligned}
$$

점유 시간 공식은 시간 대신 2차 변동 $\langle X\rangle$ 로 잰 꼴이 된다.

$$
\int_0^tg(X_s)\thinspace d\langle X\rangle_s=\int_{-\infty}^{\infty}g(a)\thinspace L_t^a(X)\thinspace da
$$

Itô–Tanaka 공식도 $B$ 를 $X$ 로 바꾸어 그대로 성립하고, 이것을 **Meyer–Itô 공식(Meyer–Itô formula)** 이라 한다. 유계변동 부분이 있으면 $a\mapsto L_t^a(X)$ 는 연속이 아닐 수 있고 오른쪽 연속인 판본을 쓴다.

예로 $X=\lvert B\rvert$ 를 보자. Tanaka 공식에서 $\beta_t=\int_0^t\mathrm{sgn}(B_s)\thinspace dB_s$ 로 두면 $X=\beta+L^0$ 이다. 여기서 $\mathrm{sgn}(0)=-1$ 로 정했으므로 $X$ 에 대한 적분은 다음과 같다.

$$
\begin{aligned}
\int_0^t\mathrm{sgn}(X_s)\thinspace dX_s
&=\int_0^t\mathrm{sgn}(X_s)\thinspace d\beta_s+\int_0^t\mathrm{sgn}(X_s)\thinspace dL_s^0\cr
&=\beta_t-L_t^0
\end{aligned}
$$

첫 항은 $X_s=0$ 인 시각의 길이가 $0$ 이라 $\mathrm{sgn}(X_s)=1$ 로 바꿔도 같다. 둘째 항은 $L^0$ 이 $X_s=0$ 일 때만 늘고 그때 $\mathrm{sgn}(0)=-1$ 이다. 이 값을 $X$ 의 Tanaka 공식 $X_t=0+(\beta_t-L_t^0)+L_t^0(X)$ 에 넣으면 $L_t^0(X)=2L_t^0$ 이다. $X\ge0$ 이므로 $a\lt 0$ 에서는 $L_t^a(X)=0$ 이다.

## Lévy 정리

$M_t=\max_{s\le t}B_s$ 라 하자. **Lévy 정리(Lévy's theorem)** 는 시각 $t\ge 0$ 을 따라 움직이는 두 과정의 쌍 $(M_t-B_t,M_t)$ 과 $(\lvert B_t\rvert,L_t^0)$ 의 분포가 과정 전체로 같다는 정리다. 최댓값에서 얼마나 내려와 있는지가 $\lvert B\rvert$ 에, 최댓값 자체가 국소 시간에 대응한다. 특히 $L_t^0$ 은 $M_t$ 와, 따라서 $\lvert B_t\rvert$ 와 분포가 같다.

증명의 요지. Tanaka 공식의 $\beta_t=\int_0^t\mathrm{sgn}(B_s)\thinspace dB_s$ 는 연속 [martingale](martingales.md) 이고 2차변동이 $\int_0^t\mathrm{sgn}(B_s)^2\thinspace ds=t$ 이므로, Brown 운동 문서의 Lévy 특성화(Lévy characterization)에 따라 Brown 운동이다. $\lvert B\rvert=\beta+L^0$ 에서 $\lvert B\rvert\ge 0$ 이고 $L^0$ 은 $\lvert B\rvert=0$ 일 때만 증가한다.

이런 분해의 증가 항은 하나뿐이고 $L_t^0=\max_{s\le t}(-\beta_s)$ 다. 이것을 Skorokhod 반사 보조정리(Skorokhod reflection lemma)라 한다. $\lvert B\rvert\ge 0$ 에서 $L_t^0\ge\max_{s\le t}(-\beta_s)$ 가 나오고, $L^0$ 이 $\lvert B\rvert=0$ 일 때만 증가한다는 조건에서 등호가 나온다. $W=-\beta$ 로 두면 $W$ 는 Brown 운동이고 $L^0=\max W$, $\lvert B\rvert=\max W-W$ 다.

## Ray–Knight 정리

$\tau$ 를 $B$ 가 $1$ 에 처음 닿는 시각이라 하자. **Ray–Knight 정리(Ray–Knight theorem)** 는 $a\mapsto L_\tau^{1-a}$ ($0\le a\le 1$) 가 $0$ 에서 출발한 2차원 Brown 운동 $W_a$ 의 거리 제곱 $\lVert W_a\rVert^2$ 과 같은 분포의 과정, 곧 2차원 [제곱 Bessel 과정](bessel-processes.md)이라는 정리다[^2]. 국소 시간을 시간이 아니라 공간의 점 $a$ 를 따라 읽으면 다시 확산 과정이 나온다.

# 활용

## 반사 Brown 운동

벽 $0$ 에서 튕기는 입자 $X=\lvert B\rvert$ 는 Tanaka 공식으로 $X=\beta+L^0$ 이다. $\beta$ 는 Brown 운동이고 $L^0$ 은 입자가 벽에 닿을 때만 입자를 밀어 올리는 항이다. 구간이나 영역 안에 갇힌 확산을 [확률미분방정식](stochastic-differential-equations.md)으로 쓸 때 경계에서의 반사를 이 꼴의 국소 시간 항으로 적는다.

## Tanaka 방정식

$dX=\mathrm{sgn}(X)\thinspace dB$ 의 해 $X$ 는 2차변동이 $t$ 인 연속 martingale 이므로 Brown 운동이다. $\mathrm{sgn}^2=1$ 이므로 양변에 $\mathrm{sgn}(X)$ 를 곱하면 $dB=\mathrm{sgn}(X)\thinspace dX$ 이고, Tanaka 공식으로 다음이 나온다.

$$
\begin{aligned}
B_t&=\int_0^t\mathrm{sgn}(X_s)\thinspace dX_s\cr
&=\lvert X_t\rvert-L_t^0(X)
\end{aligned}
$$

$L^0(X)$ 는 띠 $(-\varepsilon,\varepsilon)$ 에 머문 시간으로 정해지므로 $\lvert X\rvert$ 의 경로만 보면 알 수 있다. 강한 해라면 $X$ 가 $B$ 로, 따라서 $\lvert X\rvert$ 로 정해져야 하는데 $\lvert X\rvert$ 로는 $X$ 의 부호가 정해지지 않는다. 그래서 이 방정식은 약한 해를 갖고 강한 해를 갖지 않는다.

## 옵션 가격과 국소 시간

주가가 $B$ 를 따른다고 놓고, 가격이 행사가 $K$ 보다 높으면 주식 한 주를 들고 낮으면 팔아 두는 전략을 쓴다. 이 전략의 손익은 주식을 든 동안의 가격 변화를 모은 확률적분이다. Tanaka 공식의 양수 부분 식에 $a=K$ 를 넣고 옮기면 다음과 같다.

$$
\begin{aligned}
\int_0^t\mathbf 1_{\lbrace B_s\gt K\rbrace}\thinspace dB_s
={}&(B_t-K)^+-(-K)^+\cr
&-\frac12L_t^K
\end{aligned}
$$

처음 가치 $(-K)^+$ 에서 시작한 이 전략은 콜옵션의 만기 가치 $(B_t-K)^+$ 보다 $\tfrac12L_t^K$ 만큼 모자란다. 가격이 $K$ 를 오르내릴 때마다 조금 비싸게 사고 싸게 파는 손실이 쌓이고, 그 합이 국소 시간이다. 이 차이 때문에 이 전략으로 콜옵션을 복제할 수 없다[^3].

## 무작위 걷기가 0 을 지난 횟수

동전 던지기로 한 칸씩 움직이는 [무작위 걷기](random-walks.md) $S_n$ 이 $n$ 걸음 동안 $0$ 에 돌아온 횟수를 $N_n$ 이라 하자. $2k$ 걸음 뒤 $0$ 에 있으려면 앞뒤가 $k$ 번씩 나와야 하므로 확률은 $\binom{2k}{k}4^{-k}$ 이고, Stirling 근사로 약 $1/\sqrt{\pi k}$ 다. 이것을 $k=1$ 부터 $n/2$ 까지 더하면 다음과 같다.

$$
\begin{aligned}
\mathbb E N_n
&\approx\sum_{k=1}^{n/2}\frac{1}{\sqrt{\pi k}}\cr
&\approx\frac{2\sqrt{n/2}}{\sqrt\pi}=\sqrt{2n/\pi}
\end{aligned}
$$

둘째 줄은 $\sum_{k\le m}k^{-1/2}\approx2\sqrt m$ 을 쓴 것이다. 예를 들어 $n=100$ 이면 약 $8$ 번 돌아온다. 걸음 폭을 $1/\sqrt n$ 로 줄인 걷기에서 $N_n/\sqrt n$ 의 평균은 $\sqrt{2/\pi}=\mathbb E L_1^0$ 으로 간다. 국소 시간은 걷기가 한 점을 방문한 횟수를 Brown 운동의 축척으로 옮긴 양이다.

[^1]: H. F. Trotter, "A property of Brownian motion paths", Illinois Journal of Mathematics 2 (1958), 425–433.
[^2]: D. Revuz, M. Yor, Continuous Martingales and Brownian Motion, 3rd ed., Springer (1999), 6장과 11장.
[^3]: P. Carr, R. A. Jarrow, "The stop-loss start-gain paradox and option valuation: a new decomposition into intrinsic and time value", Review of Financial Studies 3 (1990), 469–492.

# 연관 문서

## 선수지식

- [Itô 적분](ito-integral.md)

## 더 알아보기

- [Skorokhod 문제](skorokhod-problem.md)

#probability #analysis #measure_theory
