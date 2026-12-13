# Wonham 필터

# 개요

**Wonham 필터(Wonham filter)** 는 상태가 몇 개뿐인 대상을 잡음 섞인 연속 측정으로 지켜볼 때, 지금 각 상태에 있을 확률을 시간에 따라 계산하는 방법이다. 기계가 작동하는지 고장 났는지 직접 볼 수 없고, 출력 신호가 잡음에 묻혀 들어온다. 지금 기계가 고장 났을 확률이 얼마인지가 이런 물음이다. Wonham 필터는 상태마다 확률 하나씩, 유한 개의 수가 만족하는 [확률미분방정식](stochastic-differential-equations.md)을 풀어 이 확률을 정확히 계산한다.

# 직관

기계는 작동(W)과 고장(D) 두 상태를 오가고, [연속시간 Markov 연쇄](continuous-time-markov-chains.md) 문서의 예처럼 작동하던 기계는 하루에 평균 $1$ 번 고장 나고 고장 난 기계는 평균 $1/3$ 일 만에 고쳐진다. 기계가 작동하는 동안 출력은 시간당 $1$ 이고 고장 나면 $0$ 이다. 측정기는 짧은 시간 $\Delta$ 마다 출력의 누적 증가분 $\Delta z$ 를 보내는데, $\Delta z$ 에는 분산 $\Delta$ 인 Gauss 잡음이 더해져 있다.

지금 작동하고 있을 확률을 $p$ 라 하자. 간격마다 두 단계로 $p$ 를 고친다. 예측 단계에서는 측정 없이 시간 $\Delta$ 가 흐른다. 작동하던 쪽에서 $p\Delta$ 만큼 고장으로 넘어가고 고장 난 쪽에서 $3(1-p)\Delta$ 만큼 작동으로 돌아온다.

$$
-p\Delta+3(1-p)\Delta=(3-4p)\Delta
$$

갱신 단계에서는 [Bayes 정리](bayes.md)로 측정을 반영한다. 작동 상태에서 $\Delta z$ 는 평균 $\Delta$, 고장 상태에서는 평균 $0$ 인 Gauss 분포를 따른다. 두 밀도의 지수를 빼면 가능도의 비가 $e^y$ 이고 $y=\Delta z-\Delta/2$ 다. 이것을 $p$ 쪽에 곱하고 두 확률의 합이 $1$ 이 되게 나눈다.

$$
p\leftarrow\frac{pe^y}{pe^y+(1-p)}
$$

$e^y$ 를 2 차까지 펼치고 $(\Delta z)^2$ 을 $\Delta$ 로 바꾸면 $e^y\approx 1+\Delta z$ 다. 분모의 역수도 같은 방법으로 펼친다.

$$
\begin{aligned}
\frac{p(1+\Delta z)}{1+p\Delta z}&\approx p(1+\Delta z)(1-p\Delta z+p^2\Delta)\cr
&\approx p\bigl(1+(1-p)\Delta z-p(1-p)\Delta\bigr)\cr
&=p+p(1-p)(\Delta z-p\Delta)
\end{aligned}
$$

그래서 갱신에 의한 $p$ 의 변화는 $p(1-p)(\Delta z-p\Delta)$ 다.

두 단계를 더하고 $\Delta\to 0$ 으로 보내면 다음이 나온다.

$$
dp_t=(3-4p_t)\thinspace dt+p_t(1-p_t)\bigl(dz_t-p_t\thinspace dt\bigr)
$$

$dz_t-p_t\thinspace dt$ 는 들어온 측정에서 지금 확률로 예상한 출력을 뺀 것이다. 측정이 예상보다 크면 $p$ 가 오르고 작으면 내려간다. 측정이 없으면 둘째 항이 없고, $p$ 는 첫째 항이 $0$ 이 되는 $3-4p=0$ 의 해 $3/4$ 로 간다. 연속 상태의 [Zakai 방정식](zakai-equation.md)은 밀도 전체를 편미분방정식으로 따라가야 했지만, 여기서는 상태가 둘이라 수 하나의 방정식으로 끝난다.

# 정의

## 모형

$X_t$ 가 상태 $\lbrace 1,\dots,N\rbrace$ 위의 연속시간 Markov 연쇄이고 생성행렬이 $Q$ 다. 관측은 다음 확률미분방정식을 따른다.

$$
dZ_t=h(X_t)\thinspace dt+dW_t
$$

$W$ 는 $X$ 와 독립인 [Brown 운동](brownian-motion.md)이고 $h$ 는 상태마다 정한 실수 $h_1,\dots,h_N$ 이다. $H$ 를 $h_i$ 를 대각선에 놓은 대각행렬이라 한다. 직관 절의 예는 $N=2$, $h_W=1$, $h_D=0$ 이고 $Q$ 는 다음이다.

$$
Q=\begin{pmatrix}-1&1\cr 3&-3\end{pmatrix}
$$

## Wonham 필터

$\pi_t$ 를 $i$ 번째 성분이 $\Pr\lbrack X_t=i\mid Z_s,\thinspace s\le t\rbrack$ 인 열벡터라 하자. 다음 방정식으로 $\pi_t$ 를 계산하는 절차를 **Wonham 필터** 라 한다[^1].

$$
\begin{aligned}
d\pi_t&=Q^{\mathsf T}\pi_t\thinspace dt\cr
&\quad+\bigl(H-(h^{\mathsf T}\pi_t)I\bigr)\pi_t\bigl(dZ_t-h^{\mathsf T}\pi_t\thinspace dt\bigr)
\end{aligned}
$$

$h^{\mathsf T}\pi_t$ 는 지금 확률로 예상한 출력의 시간당 크기다. $N=2$ 에서 $\pi_t=(p_t,1-p_t)$ 이면 $h^{\mathsf T}\pi_t=p_t$ 이다. 첫 성분을 계산하면 $Q^{\mathsf T}\pi_t$ 에서 $-p_t+3(1-p_t)=3-4p_t$ 가, 둘째 항의 계수에서 $(1-p_t)p_t$ 가 나와 직관 절의 방정식이 된다.

# 성질

## 정규화하지 않은 필터

Zakai 방정식을 이 모형에 쓰면 정규화하지 않은 확률 벡터 $\sigma_t$ 는 다음 선형 방정식을 만족한다.

$$
d\sigma_t=Q^{\mathsf T}\sigma_t\thinspace dt+H\sigma_t\thinspace dZ_t
$$

$\pi_t$ 는 $\sigma_t$ 를 성분의 합으로 나눈 것이다. 미지수가 $N$ 개의 수이므로 Zakai 방정식이 연립 선형 확률미분방정식이 되고, 근사 없이 계산된다. Wonham 필터의 방정식은 이 나눗셈에 Itô 공식을 쓴 Kushner–Stratonovich 방정식이다.

## 양수성

정리. $\pi_0$ 의 성분이 모두 양수이면 모든 $t$ 에서 $\pi_t$ 의 성분은 양수이고 합은 $1$ 이다.

증명의 요지. $\rho_t=e^{-HZ_t}\sigma_t$ 로 두면 Itô 공식으로 $dZ_t$ 항이 지워지고, $\rho_t$ 는 다음 선형 [상미분방정식](ordinary-differential-equations.md)을 만족한다.

$$
\frac{d\rho_t}{dt}=e^{-HZ_t}\Bigl(Q^{\mathsf T}-\frac12H^2\Bigr)e^{HZ_t}\rho_t
$$

$H$ 가 대각행렬이므로 이 계수 행렬의 $(i,j)$ 성분은 $Q^{\mathsf T}$ 의 $(i,j)$ 성분에 양수 $e^{(h_j-h_i)Z_t}$ 를 곱한 것이고, $H^2$ 은 대각에만 들어간다. 그래서 비대각 성분이 음이 아니므로, 성분이 양수인 벡터에서 출발한 해는 성분이 양수로 남는다. 합은 나눗셈으로 $1$ 이 된다.

## 정보 없는 측정

$h$ 의 성분이 모두 같으면 측정에 상태의 정보가 없어 둘째 항이 사라지고, $\pi_t$ 는 $e^{tQ^{\mathsf T}}\pi_0$ 이다. 이것은 연속시간 Markov 연쇄의 분포가 [행렬 지수](matrix-exponential.md)로 흘러가는 것과 같다.

# 활용

- 가장 빠른 변화 탐지(quickest change detection). 고장 난 기계가 고쳐지지 않는 경우, 곧 $Q$ 의 둘째 행이 $0$ 인 경우에 고장 확률 $1-p_t$ 를 Wonham 필터로 계산한다. 늦은 탐지와 거짓 경보의 비용을 함께 줄이는 정지 규칙은 $1-p_t$ 가 정해진 문턱을 처음 넘는 시각에 멈추는 것이다[^2].
- 국면 전환 모형(regime-switching model). 금리나 주가의 표류가 보이지 않는 몇 개의 국면 사이를 오가는 모형에서 지금의 국면 확률을 이 필터로 계산하고, 그 확률로 가중한 표류를 가격 계산과 포트폴리오 선택에 쓴다[^3].
- [은닉 Markov 모형](hidden-markov-model.md)의 전진 알고리즘은 시간이 이산이고 관측이 유한집합에 값을 갖는 경우의 같은 계산이다. 정규화하지 않은 전진 확률에 전이행렬과 관측 확률을 차례로 곱한다.

[^1]: W. M. Wonham, "Some applications of stochastic differential equations to optimal nonlinear filtering", *SIAM Journal on Control* 2 (1965), 347–369.
[^2]: A. N. Shiryaev, "On optimum methods in quickest detection problems", *Theory of Probability and Its Applications* 8 (1963), 22–46.
[^3]: Robert J. Elliott, Lakhdar Aggoun, John B. Moore, *Hidden Markov Models: Estimation and Control*, Springer, 1995.

# 연관 문서

## 선수지식

- [연속시간 Markov 연쇄](continuous-time-markov-chains.md)
- [Zakai 방정식](zakai-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #signal_processing
