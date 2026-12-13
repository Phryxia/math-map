# 반사 후방 확률미분방정식

# 개요

**반사 후방 확률미분방정식(reflected backward stochastic differential equation, 반사 BSDE)** 은 [후방 확률미분방정식](backward-sdes.md)의 해가 주어진 아래 경계 아래로 내려가지 않도록, 해가 경계에 닿을 때만 해를 밀어 올리는 증가 과정을 미지수로 더한 방정식이다. 행사가 $100$ 인 풋옵션을 지금 행사하면 주가가 $0$ 근처일 때 약 $100$ 을 받는데, 만기 $1$ 년 뒤에만 행사할 수 있는 옵션의 값은 연속 복리 연 $0.05$ 의 금리로 할인해 약 $95.1$ 이다. 언제든 행사할 수 있는 [미국형 옵션](american-options.md)의 값은 지금 행사해 받는 금액 아래로 내려갈 수 없고, 반사 BSDE 는 이 조건을 방정식의 일부로 넣어 그 값을 구한다.

# 직관

주가가 $S$ 이고 금리가 $r$ 인 시장에서, 만기에만 행사하는 풋의 값 $Y$ 는 다음 후방 확률미분방정식의 해다. 끝값이 주어지고 $Z$ 를 함께 풀어야 한다.

$$
\begin{aligned}
dY_t&=rY_t\thinspace dt+Z_t\thinspace dW_t\cr
Y_T&=(100-S_T)^+
\end{aligned}
$$

주가가 $0$ 에 가까우면 만기 보수가 거의 확실히 $100$ 이므로 $Y_t\approx 100e^{-r(T-t)}$ 이고, $r=0.05$, $T-t=1$ 이면 약 $95.1$ 이다.

언제든 행사할 수 있으면 이 값은 너무 작다. 지금 행사하면 $100-S_t\approx 100$ 을 받으므로, 옵션의 값은 어느 시각에도 $100-S_t$ 이상이어야 한다. 그래서 값이 $100-S_t$ 에 닿을 때마다 밑에서 받쳐 주는 항 $dA_t\ge 0$ 을 방정식에 더한다.

받쳐 주는 양은 값이 경계에 닿아 있는 동안만 늘어난다. 받쳐 준 방정식은 다음과 같다.

$$
dY_t=rY_t\thinspace dt-dA_t+Z_t\thinspace dW_t
$$

주가가 행사 경계 아래에 머무는 동안 값은 $Y_t=100-S_t$ 이다. 위험 중립 측도 아래 주가가 $dS_t=rS_t\thinspace dt+\sigma S_t\thinspace dW_t$ 를 따르면, 양쪽의 $dt$ 항을 맞춘다.

$$
\begin{aligned}
dY_t&=-dS_t=-rS_t\thinspace dt-\sigma S_t\thinspace dW_t\cr
rY_t\thinspace dt-dA_t&=r(100-S_t)\thinspace dt-dA_t
\end{aligned}
$$

두 $dt$ 항이 같으려면 $dA_t=100r\thinspace dt$ 이다. 일찍 행사한 사람이 행사가 $100$ 에서 받는 이자만큼 $A$ 가 늘어난다.

# 정의

$W$ 는 [Brown 운동](brownian-motion.md)이고 $(\mathcal F_t)$ 는 $W$ 가 생성하는 여과다. 끝값 $\xi$ 와 생성자 $f$ 는 후방 확률미분방정식 문서와 같은 조건을 만족한다. **장애물(obstacle)** $L$ 은 연속인 적합 과정이고 $L_T\le\xi$, $\mathbb E\lbrack\sup_t(L_t^+)^2\rbrack\lt\infty$ 를 만족한다.

다음을 만족하는 적합 과정의 세 쌍 $(Y,Z,A)$ 를 반사 BSDE 의 해라 한다.

$$
Y_t=\xi+\int_t^Tf(s,Y_s,Z_s)\thinspace ds+A_T-A_t-\int_t^TZ_s\thinspace dW_s
$$

- 모든 $t$ 에서 $Y_t\ge L_t$ 이다.
- $A$ 는 연속인 증가 과정이고 $A_0=0$ 이다.
- $\int_0^T(Y_t-L_t)\thinspace dA_t=0$ 이다.

셋째 조건은 $A$ 가 $Y=L$ 인 시각에만 늘어난다는 뜻이고, [Skorokhod 문제](skorokhod-problem.md)의 최소성 조건과 같은 꼴이다. 직관 절은 $f(t,y,z)=-ry$, $\xi=(100-S_T)^+$, $L_t=(100-S_t)^+$ 인 경우다.

# 성질

## 존재와 유일성

$f$ 가 Lipschitz 이면 반사 BSDE 의 해 $(Y,Z,A)$ 가 유일하게 존재한다[^1]. 증명은 반사 없는 경우처럼 축약사상의 고정점을 쓰거나, 장애물 아래로 내려간 만큼에 큰 벌점 $n(Y_t-L_t)^-$ 을 준 BSDE 의 해가 $n\to\infty$ 에서 수렴함을 쓴다.

## 최적 정지 표현

$\mathcal T_t$ 를 $\lbrack t,T\rbrack$ 에 값을 갖는 정지시각 전체라 하면 해는 다음을 만족한다[^1].

$$
\begin{aligned}
Y_t=\underset{\tau\in\mathcal T_t}{\mathrm{ess\thinspace sup}}\thinspace\mathbb E\Bigl\lbrack
&\int_t^\tau f(s,Y_s,Z_s)\thinspace ds\cr
&+L_\tau\mathbf 1\lbrace\tau\lt T\rbrace\cr
&+\xi\thinspace\mathbf 1\lbrace\tau=T\rbrace\Bigm\vert\mathcal F_t\Bigr\rbrack
\end{aligned}
$$

ess sup 은 확률변수들의 상한을 거의 확실히 잡은 것이다. 정지시각 $\tau$ 에서 멈추면 그때의 장애물 값을 받고, 끝까지 가면 $\xi$ 를 받는다.

최댓값은 $\tau^\ast=\inf\lbrace s\ge t:Y_s=L_s\rbrace\wedge T$ 에서 얻는다. 아무 $\tau$ 에서 정의식의 조건부 기댓값을 취하면 $Y_\tau\ge L_\tau$ 와 $A_\tau-A_t\ge 0$ 에서 우변 이상이 나온다. $\tau^\ast$ 에서는 그 전에 $A$ 가 늘지 않고 $Y_{\tau^\ast}=L_{\tau^\ast}$ 이므로 등호다.

$f$ 가 $(y,z)$ 에 의존하지 않으면 $Y$ 는 [최적 정지](optimal-stopping.md)의 Snell 포락을 연속 시간으로 옮긴 것이다. 직관 절에서는 미국형 풋의 가격식이 나온다.

## 비교 정리

두 반사 BSDE 에서 $\xi^1\ge\xi^2$, $f^1\ge f^2$, $L^1\ge L^2$ 이면 모든 $t$ 에서 $Y_t^1\ge Y_t^2$ 다[^1]. 장애물이 높을수록, 곧 행사해 받는 금액이 클수록 옵션의 값이 크다.

## 장애물 편미분방정식

$X$ 가 [확률미분방정식](stochastic-differential-equations.md) $dX_t=b(X_t)\thinspace dt+\sigma(X_t)\thinspace dW_t$ 의 해이고 $\xi=g(X_T)$, $L_t=h(t,X_t)$ 라 하자. $\mathcal L$ 을 $X$ 의 생성원이라 하면 $Y_t=u(t,X_t)$ 이고, $u$ 는 다음 장애물 문제의 점성해다[^1].

$$
\begin{aligned}
\min\Bigl\lbrace u-h,\ -\partial_tu-\mathcal Lu-f\bigl(t,x,u,\sigma^\top\nabla u\bigr)\Bigr\rbrace&=0\cr
u(T,x)&=g(x)
\end{aligned}
$$

최솟값이 $0$ 이라는 것은 두 식이 모두 $0$ 이상이고 적어도 하나는 $0$ 이라는 뜻이다.

$u\gt h$ 인 영역에서는 반사 없는 BSDE 의 편미분방정식이 성립하고, $u=h$ 인 영역에서 $A$ 가 늘어난다. 미국형 옵션 문서의 변분 부등식이 $f=-ry$ 인 경우다.

# 활용

- 미국형 옵션. 직관 절처럼 장애물을 행사 보수로 두면 가격과 행사 경계가 나오고, $f$ 를 비선형으로 바꾸면 빌리는 금리와 빌려주는 금리가 다른 시장의 가격도 같은 틀로 다룬다.
- Dynkin 게임. 아래 경계와 위 경계를 함께 두는 이중 반사 BSDE 의 해는, 한 사람은 멈춰서 아래 경계를 받고 다른 사람은 멈춰서 위 경계를 내는 정지 게임의 값이다[^2]. 발행자가 조기 상환할 수 있는 채권의 가격이 이 꼴이다.
- [장애물 문제](obstacle-problem.md)의 확률적 표현. 편미분방정식의 장애물 문제의 해를 반사 BSDE 의 해로 적어 Monte Carlo 방법으로 계산한다.

[^1]: N. El Karoui, C. Kapoudjian, E. Pardoux, S. Peng, M. C. Quenez, "Reflected solutions of backward SDE's, and related obstacle problems for PDE's", *Annals of Probability* 25 (1997), 702–737.

[^2]: J. Cvitanić, I. Karatzas, "Backward stochastic differential equations with reflection and Dynkin games", *Annals of Probability* 24 (1996), 2024–2056.

# 연관 문서

## 선수지식

- [후방 확률미분방정식](backward-sdes.md)
- [미국형 옵션](american-options.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #optimization
