# 확률근사의 상미분방정식 방법

# 개요

**확률근사의 상미분방정식 방법(ordinary differential equation method, ODE method)** 은 잡음 섞인 작은 걸음을 되풀이하는 반복이 어디로 가는지를, 잡음을 지운 미분방정식의 해가 어디로 가는지로 판정하는 방법이다. 해가 $-1, 0, 1$ 셋인 방정식 $\theta-\theta^3=0$ 을 잡음 섞인 관측으로 풀면, 반복이 셋 가운데 어디로 가는지, 수렴하기는 하는지를 [확률근사](stochastic-approximation.md)의 수렴 정리로는 알 수 없다. 이 방법은 보폭의 합을 시간으로 보고 반복을 $\dot\theta=\theta-\theta^3$ 의 해와 견주어, 반복이 $-1$ 이나 $1$ 로 가고 $0$ 으로는 가지 않는다는 것을 보인다.

# 직관

$f(\theta)=\theta-\theta^3$ 의 값을 잡음 $w_n$ 이 섞인 관측으로만 얻으며 $f(\theta)=0$ 을 Robbins–Monro 절차로 푼다. 반복은 다음과 같다.

$$
\begin{aligned}
\theta_{n+1}&=\theta_n+\alpha_n\bigl(f(\theta_n)+w_n\bigr)\cr
\alpha_n&=\frac1n
\end{aligned}
$$

확률근사 문서의 수렴 정리는 해 $\theta^\ast$ 가 하나뿐이고 모든 $\theta\ne\theta^\ast$ 에서 $(\theta-\theta^\ast)f(\theta)\lt 0$ 이어야 쓸 수 있다. 여기서는 해가 셋이고, $\theta^\ast=1$ 로 잡으면 $\theta=-0.5$ 에서 $f(-0.5)=-0.5+0.125=-0.375$ 이므로 $(-1.5)\cdot(-0.375)=0.5625\gt 0$ 이라 조건이 깨진다.

걸음 $100$ 부터 $270$ 까지 보폭의 합은 $\sum 1/k$ 를 $\int dx/x$ 로 어림해 $\ln(271/100)\approx 1$ 이다. 이 구간에서 반복이 움직인 양은 두 합으로 갈린다.

$$
\begin{aligned}
\theta_{271}-\theta_{100}&=\sum_{k=100}^{270}\alpha_k f(\theta_k)\cr
&\quad+\sum_{k=100}^{270}\alpha_k w_k
\end{aligned}
$$

첫째 합은 $\dot\theta=f(\theta)$ 를 보폭 $\alpha_k$ 로 [Euler 방법](euler-method.md)을 써서 시간 $1$ 만큼 푼 것이다. 둘째 합은 평균이 $0$ 이고, 잡음이 서로 독립이고 분산이 $\sigma^2$ 이면 분산이 각 항의 분산의 합이다. $\sum 1/k^2$ 를 $\int dx/x^2$ 로 어림하면 다음과 같다.

$$
\begin{aligned}
\sigma^2\sum_{k=100}^{270}\alpha_k^2&\approx\sigma^2\Bigl(\frac1{100}-\frac1{271}\Bigr)\cr
&\approx 0.0063\thinspace\sigma^2
\end{aligned}
$$

같은 시간 길이 $1$ 을 걸음 $1000$ 부터 가면 이 값이 약 $0.00063\thinspace\sigma^2$ 로 열 배 작아진다.

걸음이 늦을수록 보폭이 작아져 첫째 합은 미분방정식의 해에 가까워지고 둘째 합은 $0$ 에 가까워진다.

그래서 보폭의 합을 시간으로 삼으면, 늦은 걸음의 반복은 길이 $1$ 인 시간 동안 $\dot\theta=\theta-\theta^3$ 의 해를 거의 그대로 따라간다. $f(\theta)=\theta(1-\theta)(1+\theta)$ 는 $0\lt\theta\lt 1$ 에서 양수, $\theta\gt 1$ 에서 음수이고, 홀함수다. 그래서 이 방정식의 해는 $\theta\gt 0$ 에서 출발하면 $1$ 로, $\theta\lt 0$ 에서 출발하면 $-1$ 로 가고, $0$ 에서 출발한 해만 $0$ 에 머문다. 반복도 $-1, 0, 1$ 가운데 하나로 간다. 반복이 $0$ 으로 가려면 잡음이 매번 반복을 $0$ 근처에 붙잡아 두어야 하므로, 잡음이 양쪽으로 흔들면 그럴 확률은 $0$ 이다.

# 정의

## 반복과 평균 미분방정식

다음 꼴의 $\mathbb R^d$ 위의 반복을 다룬다.

$$
\theta_{n+1}=\theta_n+\alpha_n\bigl(f(\theta_n)+M_{n+1}\bigr)
$$

$f:\mathbb R^d\to\mathbb R^d$ 는 국소 [Lipschitz 사상](lipschitz-maps.md)(locally Lipschitz map)이고, $M_{n+1}$ 은 $\mathbb E\lbrack M_{n+1}\mid\mathcal F_n\rbrack=0$ 인 martingale 차분(martingale difference)이다. $\mathcal F_n$ 은 $\theta_0, M_1, \dots, M_n$ 이 생성하는 $\sigma$ 대수다. 직관 절에서는 $d=1$, $f(\theta)=\theta-\theta^3$, $M_{n+1}=w_n$ 이다.

이 반복의 **평균 미분방정식(mean ODE)** 은 $\dot\theta=f(\theta)$ 다. 시각 $0$ 에 $x$ 에서 출발한 해의 시각 $h$ 에서의 값을 $\Phi_h(x)$ 로 쓴다. 반복을 이 방정식의 해와 견주는 방법은 Ljung 이 도입했다[^1].

## 보간 경로

시각을 $t_0=0$, $t_n=\sum_{k\lt n}\alpha_k$ 로 둔다. **보간 경로(interpolated process)** $\bar\theta$ 는 $\bar\theta(t_n)=\theta_n$ 이고 각 구간 $\lbrack t_n,t_{n+1}\rbrack$ 에서 일차함수인 연속 함수 $\lbrack 0,\infty)\to\mathbb R^d$ 다. 직관 절의 $\alpha_n=1/n$ 에서는 $t_n\approx\ln n$ 이므로 걸음 $100$ 에서 $271$ 까지가 시각 길이 $1$ 이다.

## 점근 유사 궤적

연속 함수 $z:\lbrack 0,\infty)\to\mathbb R^d$ 가 모든 $T\gt 0$ 에 대해 다음을 만족하면 $\Phi$ 의 **점근 유사 궤적(asymptotic pseudotrajectory)** 이라 한다[^2].

$$
\lim_{t\to\infty}\thinspace\sup_{0\le h\le T}\Vert z(t+h)-\Phi_h(z(t))\Vert=0
$$

시각 $t$ 에서 $z(t)$ 를 출발점으로 미분방정식을 풀어 견주면, 길이 $T$ 인 구간에서 벌어지는 차이가 $t$ 가 커질수록 $0$ 으로 간다.

## 내부 사슬 추이적 집합

$\Phi$ 아래 불변인 콤팩트 집합 $L$ 이 다음을 만족하면 **내부 사슬 추이적(internally chain transitive)** 이라 한다. $L$ 의 임의의 두 점 $x, y$ 와 임의의 $\varepsilon\gt 0$, $T\gt 0$ 에 대해 $L$ 의 점 $x=x_0, x_1, \dots, x_k=y$ 와 $T$ 이상인 시각 $s_0, \dots, s_{k-1}$ 이 있어서 모든 $i$ 에서 $\Vert\Phi_{s_i}(x_i)-x_{i+1}\Vert\lt\varepsilon$ 이다. 해를 $T$ 이상 따라가다 $\varepsilon$ 보다 짧게 뛰기를 되풀이하면 $L$ 안에서 $x$ 에서 $y$ 로 갈 수 있다는 뜻이다.

직관 절의 방정식에서 한 점 집합 $\lbrace -1\rbrace$, $\lbrace 0\rbrace$, $\lbrace 1\rbrace$ 은 내부 사슬 추이적이다. 구간 $\lbrack 0,1\rbrack$ 은 불변인 콤팩트 집합이지만 내부 사슬 추이적이 아니다. $1$ 에서 출발해 짧게 뛰어도 해가 다시 $1$ 로 끌려가므로 $0$ 에 닿지 못한다.

# 성질

## Benaïm 정리

다음 넷을 가정한다.

- $\sum_n\alpha_n=\infty$ 이고 $\sum_n\alpha_n^2\lt\infty$ 다.
- 상수 $K$ 가 있어서 $\mathbb E\lbrack\Vert M_{n+1}\Vert^2\mid\mathcal F_n\rbrack\le K(1+\Vert\theta_n\Vert^2)$ 다.
- $f$ 는 국소 Lipschitz 사상이다.
- $\sup_n\Vert\theta_n\Vert\lt\infty$ 가 거의 확실하게 성립한다.

정리(Benaïm 정리, Benaïm's theorem). 위 가정 아래 거의 확실하게 보간 경로 $\bar\theta$ 는 $\Phi$ 의 점근 유사 궤적이고, 다음 극한 집합 $L$ 은 내부 사슬 추이적이다[^2].

$$
L=\bigcap_{t\ge 0}\overline{\bar\theta\bigl(\lbrack t,\infty)\bigr)}
$$

$L$ 은 보간 경로가 끝없이 되돌아오는 점들의 집합이다.

증명의 요지. 잡음의 합 $\sum_k\alpha_k M_{k+1}$ 은 분산의 합이 유한한 [martingale](martingales.md)이므로 거의 확실하게 수렴하고, 시각 $t$ 뒤 길이 $T$ 인 구간에서 잡음이 쌓인 양은 $t\to\infty$ 에서 $0$ 으로 간다. 잡음을 뺀 나머지는 미분방정식의 Euler 근사이고 그 오차는 구간 안 보폭의 제곱합 정도다. 한 걸음에서 $f$ 를 걸음 앞 점의 값으로 고정해 생기는 오차가 Lipschitz 상수와 보폭의 곱에 보폭을 곱한 크기이기 때문이다. 두 오차를 [Grönwall 부등식](gronwall-inequality.md)으로 길이 $T$ 동안 키워도 $0$ 으로 가므로 $\bar\theta$ 는 점근 유사 궤적이다. 유계인 점근 유사 궤적의 극한 집합이 내부 사슬 추이적이라는 것은 Benaïm–Hirsch 가 증명했다.

## Lyapunov 함수 판본

정리[^2]. $\Lambda$ 가 $\Phi$ 아래 불변인 콤팩트 집합이고, 연속함수 $V:\mathbb R^d\to\mathbb R$ 가 $x\notin\Lambda$, $t\gt 0$ 에서 $V(\Phi_t(x))\lt V(x)$ 를, $x\in\Lambda$ 에서 $V(\Phi_t(x))\le V(x)$ 를 만족한다고 하자. $V(\Lambda)$ 의 내부가 비어 있으면 내부 사슬 추이적 집합 $L$ 은 모두 $\Lambda$ 에 포함되고 $V$ 는 $L$ 위에서 상수다.

$V$ 는 [Lyapunov 안정성](lyapunov-stability.md)의 Lyapunov 함수를 평형점 하나가 아니라 집합 $\Lambda$ 에 대해 쓴 것이다. 직관 절에서는 $f=-g'$ 인 $g(\theta)=\theta^4/4-\theta^2/2$ 가 $V$ 이다. 해를 따라 $g$ 를 미분하면 연쇄법칙으로 다음이 나와서, $f\ne 0$ 인 점에서 $g$ 가 줄어든다.

$$
\begin{aligned}
\frac{d}{dt}g(\theta(t))&=g'(\theta)\thinspace\dot\theta\cr
&=-f(\theta)^2\le 0
\end{aligned}
$$

그래서 $\Lambda=\lbrace -1,0,1\rbrace$ 이고, $g(\pm 1)=1/4-1/2=-1/4$, $g(0)=0$ 이므로 $V(\Lambda)=\lbrace -1/4,0\rbrace$ 다. 유한 집합이어서 내부가 비어 있다. 극한 집합은 연결 집합이므로 $\Lambda$ 의 한 점이고, 반복은 $-1, 0, 1$ 가운데 하나로 수렴한다.

확률근사 문서의 수렴 정리는 $V(\theta)=\Vert\theta-\theta^\ast\Vert^2$, $\Lambda=\lbrace\theta^\ast\rbrace$ 인 경우다. $f=-\nabla g$ 이고 $g$ 가 $C^d$ 급이면 [Sard 정리](sard-theorem.md)로 임계값 집합의 측도가 $0$ 이므로, $V=g$ 와 임계점 집합 $\Lambda$ 에 이 정리를 쓸 수 있다.

## 불안정 평형점의 회피

정리(Pemantle)[^3]. $f(p)=0$ 이고 $f$ 가 $p$ 근처에서 $C^2$ 급이며 [Jacobi 행렬](jacobian-matrix.md) $Df(p)$ 의 고윳값 하나의 실수부가 양수라고 하자. 상수 $c_1, c_2\gt 0$ 과 $1/2\lt\gamma\le 1$ 이 있어 $c_1n^{-\gamma}\le\alpha_n\le c_2n^{-\gamma}$ 이고, $p$ 근처에서 모든 단위벡터 $u$ 에 대해 $\mathbb E\lbrack (M_{n+1}\cdot u)^{+}\mid\mathcal F_n\rbrack\ge c\gt 0$ 이면 $P(\theta_n\to p)=0$ 이다.

마지막 조건은 잡음이 모든 방향으로 일정한 크기 이상 흔든다는 것이다. 직관 절에서는 $f'(\theta)=1-3\theta^2$ 이어서 $f'(0)=1\gt 0$ 이므로 잡음이 양쪽으로 흔들면 $\theta_n\to 0$ 일 확률이 $0$ 이고, 반복이 유계인 사건 위에서 $\theta_n$ 은 거의 확실하게 $-1$ 이나 $1$ 로 수렴한다.

## 유계성

Benaïm 정리는 반복이 유계라는 것을 가정한다. 정리(Borkar–Meyn)[^4]. $f$ 가 Lipschitz 사상이고 다음 극한이 콤팩트 집합 위에서 고르게 존재한다고 하자.

$$
f_\infty(x)=\lim_{c\to\infty}\frac{f(cx)}{c}
$$

$f_\infty$ 는 반복이 아주 멀리 있을 때 $f$ 가 어느 방향을 가리키는지를 크기를 줄여 본 것이다.

$\dot\theta=f_\infty(\theta)$ 에서 원점이 전역 점근 안정(globally asymptotically stable)이면 $\sup_n\Vert\theta_n\Vert\lt\infty$ 가 거의 확실하게 성립한다.

$f(\theta)=-\theta+h(\theta)$ 이고 $h$ 가 유계이면 $f(cx)/c=-x+h(cx)/c$ 에서 둘째 항이 $0$ 으로 가므로 $f_\infty(x)=-x$ 이다. $\dot\theta=-\theta$ 의 해는 $\theta_0e^{-t}$ 이므로 조건이 성립한다. 직관 절의 $\theta-\theta^3$ 에서는 $f(cx)/c=x-c^2x^3$ 이 $x\ne 0$ 에서 발산한다. 이렇게 일차보다 빨리 자라는 $f$ 는 이 정리에 들지 않고, 반복을 콤팩트 집합으로 사영하는 판본을 쓰거나 유계성을 따로 보인다.

# 활용

- [확률적 경사하강법](stochastic-gradient-descent.md). $f=-\nabla g$ 이므로 Lyapunov 함수 판본에 의해 극한 집합이 손실 $g$ 의 임계점 집합에 포함된다. Pemantle 정리로 [Hessian 행렬](hessian.md)에 음의 고윳값이 있는 안장점으로 수렴할 확률은 $0$ 이다.
- [Q 학습](q-learning.md). Borkar–Meyn 은 Q 학습의 갱신이 유계성 조건을 만족함을 보여 수렴을 다시 증명했다[^4].
- [행위자–비평자](actor-critic.md). 보폭이 다른 두 반복을 빠른 쪽과 느린 쪽의 평균 미분방정식으로 따로 보는 [두 시간 스케일 확률근사](two-timescale-stochastic-approximation.md)가 수렴 증명에 쓰인다.
- [Pólya 항아리](polya-urn.md). 공을 꺼낸 색에 따라 넣는 규칙을 바꾼 항아리에서 색의 비율은 $\alpha_n\approx 1/n$ 인 확률근사이고, 비율의 극한이 평균 미분방정식의 평형점에서 정해진다. Pemantle 정리는 이 모형에서 처음 증명되었다[^3].

[^1]: L. Ljung, *Analysis of recursive stochastic algorithms*, IEEE Trans. Automat. Control **22** (1977), 551–575.

[^2]: M. Benaïm, *Dynamics of stochastic approximation algorithms*, Séminaire de Probabilités XXXIII, Lecture Notes in Math. **1709** (1999), 1–68.

[^3]: R. Pemantle, *Nonconvergence to unstable points in urn models and stochastic approximations*, Ann. Probab. **18** (1990), 698–712.

[^4]: V. S. Borkar, S. P. Meyn, *The O.D.E. method for convergence of stochastic approximation and reinforcement learning*, SIAM J. Control Optim. **38** (2000), 447–469.

# 연관 문서

## 선수지식

- [확률근사](stochastic-approximation.md)
- [Lyapunov 안정성](lyapunov-stability.md)

## 더 알아보기

- [두 시간 스케일 확률근사](two-timescale-stochastic-approximation.md)
- [가상 플레이](fictitious-play.md)

#probability #optimization #analysis #machine_learning
