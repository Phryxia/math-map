# 이차 증가 후방 확률미분방정식

# 개요

**이차 증가 후방 확률미분방정식(quadratic backward stochastic differential equation, quadratic BSDE)** 은 생성자가 $Z$ 에 대해 제곱만큼 자랄 수 있는 [후방 확률미분방정식](backward-sdes.md)이다. 위험을 싫어하는 보험사가 만기에 생길 손실 $\xi$ 에 받는 보험료를 지수 효용으로 정하면, 보험료는 손실의 평균보다 크고 시각마다 새로 계산된다. 이 보험료의 시간에 따른 변화가 생성자 $\frac{\gamma}{2}\vert z\vert^2$ 인 BSDE 를 만족한다.

생성자가 Lipschitz 조건을 어기므로 Pardoux–Peng 의 축약사상 논법은 쓰지 못한다. 끝값이 유계일 때는 근사와 지수 변환으로 해의 존재와 유일성이 증명된다.

# 직관

위험 회피 계수 $\gamma\gt 0$ 인 지수 효용을 쓰는 보험사는 만기 $T$ 의 손실 $\xi$ 에 다음 보험료를 받는다. 이 값은 지수 효용의 [기대효용](expected-utility.md) 문서의 확실성 등가를 손실 쪽에서 계산한 것이다.

$$
Y_0=\frac{1}{\gamma}\log\mathbb E\lbrack e^{\gamma\xi}\rbrack
$$

손실이 [Brown 운동](brownian-motion.md)의 끝값 $\xi=W_T$ 이면 $W_T$ 가 평균 $0$, 분산 $T$ 인 정규분포이므로 $\mathbb E\lbrack e^{\gamma W_T}\rbrack=e^{\gamma^2T/2}$ 이다.

$$
Y_0=\frac1\gamma\cdot\frac{\gamma^2T}{2}=\frac{\gamma T}{2}
$$

평균 손실은 $0$ 이지만 보험료는 양수다. 시각 $t$ 까지 본 뒤 남은 손실의 보험료는 $Y_t=W_t+\frac{\gamma}{2}(T-t)$ 이다.

이 $Y$ 는 $dY_t=-\frac{\gamma}{2}\thinspace dt+dW_t$ 를 만족한다. BSDE 의 해는 $dY_t=-f(Z_t)\thinspace dt+Z_t\thinspace dW_t$ 꼴로 움직이는 쌍 $(Y,Z)$ 다. $Z_t=1$ 로 두면 표류항이 $-\frac{\gamma}{2}Z_t^2$ 이므로, $Y$ 는 생성자 $f(z)=\frac{\gamma}{2}z^2$ 인 BSDE 의 해다. 이 생성자는 $z$ 가 커질 때 기울기도 한없이 커져 Lipschitz 조건을 만족하지 않는다.

손실이 $\xi=W_T^2$ 이고 $\gamma=1$ 이면 $T\lt\frac12$ 에서 $\mathbb E\lbrack e^{W_T^2}\rbrack=(1-2T)^{-1/2}$ 이고 보험료는 $-\frac12\log(1-2T)$ 이다. $T$ 가 $\frac12$ 에 다가가면 보험료가 한없이 커지고 $T\ge\frac12$ 에서는 정의되지 않는다. 이차 증가에서는 끝값의 크기에 조건이 필요하다.

# 정의

$W$ 를 $d$ 차원 Brown 운동, $(\mathcal F_t)$ 를 $W$ 가 생성하는 여과라 한다. 생성자 $f(t,y,z)$ 는 $y\in\mathbb R$, $z\in\mathbb R^d$ 에 대해 연속인 적합 과정이고, 상수 $C$ 가 있어 다음 **이차 증가 조건(quadratic growth condition)** 을 만족한다.

$$
\vert f(t,y,z)\vert\le C\bigl(1+\vert y\vert+\vert z\vert^2\bigr)
$$

끝값 $\xi$ 가 유계인 $\mathcal F_T$ 가측 확률변수일 때, $Y$ 가 유계이고 $\mathbb E\int_0^T\vert Z_t\vert^2\thinspace dt\lt\infty$ 인 적합 과정 쌍 $(Y,Z)$ 로서 다음을 만족하는 것을 해라 한다.

$$
Y_t=\xi+\int_t^T f(s,Y_s,Z_s)\thinspace ds-\int_t^T Z_s\thinspace dW_s
$$

직관 절의 보험료는 $f(z)=\frac{\gamma}{2}\vert z\vert^2$ 인 경우다. 이때 $dY_t=-\frac\gamma2\vert Z_t\vert^2dt+Z_t\thinspace dW_t$ 이고, $U_t=e^{\gamma Y_t}$ 에 Itô 공식을 쓰면 $dt$ 항이 서로 지워진다.

$$
\begin{aligned}
dU_t&=\gamma U_t\thinspace dY_t+\tfrac{\gamma^2}{2}U_t\vert Z_t\vert^2dt\cr
&=\gamma U_t\bigl(-\tfrac\gamma2\vert Z_t\vert^2dt+Z_t\thinspace dW_t\bigr)+\tfrac{\gamma^2}{2}U_t\vert Z_t\vert^2dt\cr
&=\gamma U_tZ_t\thinspace dW_t
\end{aligned}
$$

$\xi$ 가 유계이면 $U$ 가 유계 martingale 이고 $U_T=e^{\gamma\xi}$ 이므로 다음이 나온다.

$$
Y_t=\frac1\gamma\log\mathbb E\lbrack e^{\gamma\xi}\mid\mathcal F_t\rbrack
$$

# 성질

## Kobylanski 의 존재 정리

정리(Kobylanski)[^1]. $\xi$ 가 유계이고 $f$ 가 이차 증가 조건을 만족하면 유계인 해가 존재한다. 유계인 해 가운데 가장 큰 것과 가장 작은 것이 있다.

증명의 요지. $f$ 를 Lipschitz 생성자의 단조열로 근사하면 각 근사 BSDE 의 해가 존재한다. 지수 변환 $e^{\beta Y}$ 로 근사해의 $Y$ 가 $n$ 에 무관하게 유계임을 보이고, 근사해의 $Z$ 가 $\mathbb E\int_0^T\vert Z_t\vert^2\thinspace dt$ 에서 수렴함을 보여 극한이 해임을 얻는다.

## 유일성과 비교 정리

$f$ 가 $y$ 에 대해 Lipschitz 이고 $z$ 에 대해 다음을 만족하면 유계인 해가 유일하고, Lipschitz 경우와 같은 비교 정리가 성립한다[^1].

$$
\vert f(t,y,z)-f(t,y,z')\vert\le C\bigl(1+\vert z\vert+\vert z'\vert\bigr)\vert z-z'\vert
$$

증명의 요지. 두 해의 차는 $z$ 의 계수가 $b_t$ 인 선형 BSDE 를 만족하고 $\vert b_t\vert\le C(1+\vert Z_t\vert+\vert Z_t'\vert)$ 다. 아래의 BMO(bounded mean oscillation) 성질로 $\int b\cdot dW$ 의 확률 지수가 진짜 martingale 이므로, [Girsanov 정리](girsanov.md)로 $b$ 항을 없애면 Lipschitz 경우의 논법이 그대로 쓰인다.

## BMO 성질

유계인 해의 $Z$ 는 다음을 만족한다.

$$
\sup_\tau\Bigl\Vert\mathbb E\Bigl\lbrack\int_\tau^T\vert Z_s\vert^2\thinspace ds\Bigm\vert\mathcal F_\tau\Bigr\rbrack\Bigr\Vert_\infty\lt\infty
$$

상한은 모든 정지시간 $\tau\le T$ 에 걸친다. 곧 $\int Z\thinspace dW$ 는 [BMO martingale](bmo-martingales.md)이다. $e^{\beta Y}$ 에 Itô 공식을 쓰고 $\beta$ 를 $C$ 보다 크게 잡으면 $\vert Z\vert^2$ 의 계수가 생성자의 몫을 빼고도 양수로 남아 이 부등식이 나온다.

## 유계가 아닌 끝값

끝값이 유계가 아니어도 $\vert\xi\vert$ 의 적당한 지수 적률이 유한하면 해가 존재한다(Briand–Hu)[^2]. 필요한 지수의 크기는 생성자의 $\vert z\vert^2$ 계수와 $\vert y\vert$ 계수, $T$ 로 정해진다. 직관 절의 $\xi=W_T^2$ 는 $T\ge\frac12$ 에서 $\mathbb E\lbrack e^{\xi}\rbrack=\infty$ 이어서 생성자 $\frac12\vert z\vert^2$ 의 해가 없는 예다.

## Cole–Hopf 변환

$f=\frac{\gamma}{2}\vert z\vert^2$ 이고 $\xi=g(X_T)$ 이면 후방 확률미분방정식 문서의 비선형 [Feynman–Kac 공식](feynman-kac.md)이 주는 편미분방정식은 다음이다.

$$
\partial_tu+\mathcal Lu+\frac{\gamma}{2}\vert\sigma^{\mathsf T}\nabla u\vert^2=0
$$

$\mathcal L$ 은 상태 과정 $X$ 의 생성작용소이고 $\sigma$ 는 그 확산 계수다. $v=e^{\gamma u}$ 로 두면 연쇄법칙으로 $\partial_tv=\gamma v\thinspace\partial_tu$ 이고, $\mathcal Lv$ 에는 이차 미분에서 나온 항이 하나 더 붙는다.

$$
\begin{aligned}
\partial_tv+\mathcal Lv
&=\gamma v\bigl(\partial_tu+\mathcal Lu\bigr)+\tfrac{\gamma^2}{2}v\vert\sigma^{\mathsf T}\nabla u\vert^2\cr
&=\gamma v\Bigl(\partial_tu+\mathcal Lu+\tfrac{\gamma}{2}\vert\sigma^{\mathsf T}\nabla u\vert^2\Bigr)\cr
&=0
\end{aligned}
$$

그래서 $v$ 는 선형 방정식 $\partial_tv+\mathcal Lv=0$ 을 만족한다. 정의 절의 $U=e^{\gamma Y}$ 가 이 변환을 확률 과정 쪽에서 쓴 것이다. [Burgers 방정식](burgers-equation.md)을 [열방정식](heat-equation.md)으로 바꾸는 Cole–Hopf 변환과 같은 꼴이다.

## 연립 방정식

$Y$ 가 벡터값인 연립 이차 증가 BSDE 에서는 끝값이 유계이고 생성자가 매끄러워도 해가 없을 수 있다(Frei–dos Reis)[^3]. Kobylanski 정리의 증명은 비교 정리를 쓰므로 $Y$ 가 실숫값일 때만 성립한다.

# 활용

- 지수 효용 최대화. 완비가 아닌 시장에서 지수 효용을 최대화하는 투자자의 가치 과정과 최적 전략이 이차 증가 BSDE 의 $(Y,Z)$ 로 나타난다(Hu–Imkeller–Müller)[^4]. 청구권이 있을 때와 없을 때 두 BSDE 의 $Y_0$ 의 차가 무차별 가격(indifference price)이다.
- 엔트로피 위험 측도. $\xi\mapsto\frac1\gamma\log\mathbb E\lbrack e^{\gamma\xi}\rbrack$ 는 시간에 대해 일관된 볼록 위험 측도이고, [정합 위험 측도](coherent-risk-measures.md)와 달리 양의 동차가 아니다. 생성자가 $z$ 에 대해 볼록이고 이차 증가인 BSDE 가 같은 꼴의 위험 측도를 준다.
- 위험 민감 제어. 비용의 지수의 기댓값을 최소화하는 제어 문제의 가치 함수가 Cole–Hopf 변환으로 이차 항이 있는 [Hamilton–Jacobi–Bellman 방정식](hamilton-jacobi-bellman.md)을 만족하고, 그 확률 표현이 이차 증가 BSDE 다.

[^1]: M. Kobylanski, "Backward stochastic differential equations and partial differential equations with quadratic growth", The Annals of Probability 28 (2000), 558–602.
[^2]: P. Briand, Y. Hu, "BSDE with quadratic growth and unbounded terminal value", Probability Theory and Related Fields 136 (2006), 604–618.
[^3]: C. Frei, G. dos Reis, "A financial market with interacting investors: does an equilibrium exist?", Mathematics and Financial Economics 4 (2011), 161–182.
[^4]: Y. Hu, P. Imkeller, M. Müller, "Utility maximization in incomplete markets", The Annals of Applied Probability 15 (2005), 1691–1712.

# 연관 문서

## 선수지식

- [후방 확률미분방정식](backward-sdes.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #optimization
