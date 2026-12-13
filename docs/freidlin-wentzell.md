# Freidlin–Wentzell 이론

# 개요

**Freidlin–Wentzell 이론(Freidlin–Wentzell theory)** 은 잡음의 세기가 $0$ 으로 가는 [확률미분방정식](stochastic-differential-equations.md)의 해가 결정론적 궤도에서 벗어날 확률을 작용범함수로 재는 이론이다. 골짜기 바닥에 놓인 공을 작은 진동이 계속 흔들면, 공은 대부분 바닥 근처에 머물지만 아주 오래 기다리면 언젠가 능선을 넘는다. Freidlin–Wentzell 이론은 공이 지날 수 있는 경로마다 비용을 매기고, 가장 싼 경로의 비용으로 능선을 넘기까지 걸리는 시간과 넘는 길을 구한다.

# 직관

$\mathbb R^d$ 에서 잡음의 세기를 $\sqrt\varepsilon$ 으로 둔 방정식을 본다. $W$ 는 $d$ 차원 [Brown 운동](brownian-motion.md)이고 $b$ 는 벡터장이다.

$$
dX^\varepsilon_t=b(X^\varepsilon_t)\thinspace dt+\sqrt\varepsilon\thinspace dW_t,\qquad X^\varepsilon_0=x_0
$$

$b$ 가 퍼텐셜 $V$ 의 음의 기울기이고 $x_0$ 이 $V$ 의 국소 최솟값이면, $\varepsilon=0$ 에서 해는 $x_0$ 에 머문다. $\varepsilon\gt 0$ 에서는 해가 우물의 벽을 넘어 다른 최솟값으로 간다. 그 일이 일어나기까지 걸리는 시간을 재려 한다.

평형 근처에서 $b$ 를 선형화하면 해가 [Gauss 과정](gaussian-processes.md)이고 평형에서의 거리가 $\sqrt\varepsilon$ 크기다. 벽까지의 거리는 $\varepsilon$ 에 무관한 양이므로 Gauss 꼬리가 $e^{-c/\varepsilon}$ 꼴의 확률을 준다. 그런데 선형화는 평형 근처에서만 맞고 벽은 그 밖에 있으므로 이 계산은 상수 $c$ 를 주지 못하고, 어느 경로로 넘는지도 말하지 않는다.

벽을 넘는 사건을 한 번에 재는 대신 경로마다 따로 잰다. 해가 주어진 경로 $\varphi$ 를 따라가려면 잡음이 매 순간 $\dot\varphi-b(\varphi)$ 만큼 밀어야 한다. 짧은 시간 $\Delta t$ 동안 잡음의 증분 $\sqrt\varepsilon\thinspace\Delta W$ 는 평균 $0$, 분산 $\varepsilon\Delta t$ 인 정규분포이므로, 그 증분이 $v\Delta t$ 가 될 밀도는 다음에 비례한다.

$$
\exp\Bigl(-\frac{\lvert v\Delta t\rvert^2}{2\varepsilon\Delta t}\Bigr)=\exp\Bigl(-\frac{1}{\varepsilon}\cdot\frac12\lvert v\rvert^2\Delta t\Bigr)
$$

$v=\dot\varphi-b(\varphi)$ 를 넣고 모든 구간을 곱하면 지수 안에 $\tfrac12\lvert v\rvert^2$ 의 시간 적분이 모인다. 벽을 넘는 경로들 가운데 그 적분이 가장 작은 것이 사건의 확률을 정한다.

# 정의

## 작용범함수

$\varphi:\lbrack 0,T\rbrack\to\mathbb R^d$ 가 절대연속이면 **작용범함수(action functional)** 를 다음으로 정의한다.

$$
I_T(\varphi)=\frac12\int_0^T\lvert\dot\varphi_t-b(\varphi_t)\rvert^2\thinspace dt
$$

절대연속이 아닌 경로에서는 $I_T(\varphi)=\infty$ 로 둔다. $b=0$ 이고 $\varphi_t=ty/T$ 이면 $\dot\varphi=y/T$ 이므로 $I_T(\varphi)=\lvert y\rvert^2/(2T)$ 다. $b=0$ 인 경우의 작용범함수가 Schilder 정리(Schilder's theorem)의 비율함수(rate function)다.

## 준퍼텐셜

평형 $x_0$ 에서 점 $y$ 로 가는 **준퍼텐셜(quasi-potential)** 은 두 점을 잇는 모든 시간과 경로에서 작용을 최소화한 값이다.

$$
U(x_0,y)=\inf\lbrace I_T(\varphi):T\gt 0,\thinspace\varphi_0=x_0,\thinspace\varphi_T=y\rbrace
$$

$b=-\nabla V$ 인 경우 $U(x_0,y)=2\bigl(V(y)-V(x_0)\bigr)$ 이고, 최소를 주는 경로는 결정론적 흐름을 시간 방향으로 뒤집은 것이다.

1 차원에서 $V(x)=x^2/2$, 곧 $b(x)=-x$ 이면 $U(0,y)=y^2$ 이다. 뒤집은 흐름은 $\dot\varphi=\varphi$ 이고, 이 경로에서 $\dot\varphi-b(\varphi)=2\varphi$ 다. 적분 안을 $2\varphi^2=2\varphi\dot\varphi$ 로 바꾸면 $\varphi^2$ 의 미분이 된다.

$$
\begin{aligned}
\frac12\int\lvert\dot\varphi-b(\varphi)\rvert^2dt&=\int 2\varphi\dot\varphi\thinspace dt\cr
&=y^2-0
\end{aligned}
$$

$\dot\varphi=\varphi$ 의 해는 $0$ 을 떠나는 데 무한한 시간이 걸리므로, 이 값은 $T\to\infty$ 의 극한에서 얻는 하한이다. 정의에 $T$ 에 대한 하한을 넣은 것이 이 때문이다.

# 성질

## Schilder 정리

$\sqrt\varepsilon\thinspace W$ 의 분포는 $\varepsilon\to 0$ 에서 비율함수 $\tfrac12\int_0^T\lvert\dot\varphi\rvert^2dt$ 의 [대편차 원리](large-deviations.md)를 만족한다[^1]. 증명은 Brown 경로를 조각마다 선형인 경로로 근사하고, 유한 차원 증분의 Gauss 꼬리에 Cramér 정리(Cramér's theorem)를 쓰는 것이다. 직관 절의 증분 밀도 계산이 이 증명의 한 조각이다.

## Freidlin–Wentzell 정리

$b$ 가 Lipschitz 조건을 만족하면 $X^\varepsilon$ 의 분포는 연속 경로 공간 $C(\lbrack 0,T\rbrack;\mathbb R^d)$ 에서 비율함수 $I_T$ 의 대편차 원리를 만족한다[^2]. 닫힌집합 $F$ 와 열린집합 $G$ 에서 다음이 성립한다.

$$
\begin{aligned}
\limsup_{\varepsilon\to 0}\varepsilon\log P(X^\varepsilon\in F)&\le-\inf_FI_T\cr
\liminf_{\varepsilon\to 0}\varepsilon\log P(X^\varepsilon\in G)&\ge-\inf_GI_T
\end{aligned}
$$

잡음이 가법적이므로 잡음 경로 $w$ 에서 해 $X$ 를 주는 사상이 상한 노름에서 연속이다. Schilder 정리에 축약 원리(contraction principle)를 적용하면 $\varphi$ 의 비율함수는 $\varphi$ 를 낳는 잡음 경로들의 비율함수 하한이다.

$$
\inf\Bigl\lbrace\tfrac12\int_0^T\lvert\dot w\rvert^2dt\Bigm\vert\dot\varphi=b(\varphi)+\dot w\Bigr\rbrace
$$

조건식을 풀면 $\dot w=\dot\varphi-b(\varphi)$ 가 유일한 선택이므로 그 하한이 $I_T(\varphi)$ 다. 잡음이 상태에 의존하면 사상이 연속이 아니고, 그때는 결정론적 궤도 주변에서 방정식을 직접 근사해 같은 결론을 얻는다.

## 탈출 시간

$D$ 가 $x_0$ 의 끌림 영역이고 경계 $\partial D$ 에서 준퍼텐셜의 최솟값이 $U^\ast$ 이면, $D$ 를 처음 벗어나는 시각 $\tau^\varepsilon$ 의 기대값이 다음을 만족한다[^2].

$$
\lim_{\varepsilon\to 0}\varepsilon\log E\lbrack\tau^\varepsilon\rbrack=U^\ast
$$

$b=-\nabla V$ 에서 $U^\ast=2\Delta V$ 이고 $\Delta V$ 는 평형에서 가장 낮은 안장점까지의 퍼텐셜 차다. 그래서 기다리는 시간은 대략 $e^{2\Delta V/\varepsilon}$ 이다. 탈출 지점은 그 안장점 근방에 집중하고, 탈출 경로는 준퍼텐셜을 최소화하는 경로에 수렴한다.

# 활용

- 화학 반응의 속도상수가 활성화 에너지에 지수적으로 의존한다는 Kramers 법칙(Kramers' law)이 탈출 시간 정리의 특수한 경우다. 온도가 $\varepsilon$ 의 자리에 들어가고 안장점이 전이 상태가 된다.
- 여러 평형이 있는 계에서 평형 사이의 전이 확률을 준퍼텐셜의 차로 비교하면, 긴 시간 뒤의 분포가 준퍼텐셜이 가장 낮은 평형에 집중한다. 전이 경로를 수치로 찾는 방법이 이 변분 문제를 푼다.
- 희소사건의 확률을 추정하는 중요도 표본추출(importance sampling)에서 표본을 어느 방향으로 기울일지를 작용을 최소화하는 경로가 정한다. 통신망의 버퍼 넘침과 보험의 파산 확률 추정에 쓴다.
- 무한차원으로 넓힌 판본이 확률적 편미분방정식의 상 사이 전이를 다루고, 작용범함수가 계면의 면적에 대한 범함수로 나타난다.

[^1]: M. Schilder, "Some asymptotic formulas for Wiener integrals", Transactions of the American Mathematical Society **125** (1966), 63–85.

[^2]: M. I. Freidlin, A. D. Wentzell, *Random Perturbations of Dynamical Systems*, 3판, Springer, 2012, 3 장과 4 장. 탈출 시간과 준퍼텐셜은 4 장이다.

# 연관 문서

## 선수지식

- [대편차 원리](large-deviations.md)
- [확률미분방정식](stochastic-differential-equations.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #statistics
