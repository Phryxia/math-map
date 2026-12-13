# Kou 모형

# 개요

**Kou 모형(Kou model)** 은 주가의 도약 크기를 위쪽과 아래쪽에서 서로 다른 지수분포로 두는 점프 확산 모형이다. 주가가 $110$ 에 닿으면 무효가 되는 [장벽 옵션](barrier-options.md)의 가격을 구하려면 주가가 장벽을 처음 넘는 시각과 넘은 순간의 위치를 알아야 한다. 도약 크기가 정규분포인 [Merton 점프 확산 모형](merton-jump-diffusion.md)에서는 도약으로 장벽을 넘은 뒤 얼마나 넘었는지의 분포가 장벽까지의 거리에 따라 달라 이 계산이 닫히지 않는다. Kou 모형에서는 지수분포의 무기억성 때문에 넘은 양이 늘 같은 지수분포를 따르고, 장벽 옵션과 첫 통과 시각의 분포가 닫힌 꼴로 나온다.

# 직관

로그 주가가 연속적으로 흔들리다가 1 년에 평균 한 번 도약한다고 하자. 도약은 확률 $0.4$ 로 위쪽이고 그 크기는 평균 $0.05$ 인 지수분포, 확률 $0.6$ 으로 아래쪽이고 그 크기는 평균 $0.1$ 인 지수분포를 따른다.

로그 주가가 장벽보다 $0.02$ 아래에 있을 때 위쪽 도약이 일어나 장벽을 넘었다고 하자. 도약 크기 $Y$ 가 $0.02$ 를 넘었다는 조건 아래에서, 넘은 양 $Y-0.02$ 가 $y$ 보다 클 확률은 다음과 같다.

$$
\begin{aligned}
P(Y-0.02\gt y\mid Y\gt 0.02)
&=\frac{e^{-20(0.02+y)}}{e^{-20\times 0.02}}\cr
&=e^{-20y}
\end{aligned}
$$

이것은 다시 평균 $0.05$ 인 지수분포다. 장벽보다 $0.04$ 아래에서 넘어도 같다. 그래서 장벽을 넘은 뒤의 위치가 넘기 전의 위치와 상관없이 정해지고, 첫 통과 문제가 몇 개의 지수함수로 풀린다.

# 정의

로그 수익률 $X_t=\log(S_t/S_0)$ 이 다음을 따르는 모형을 Kou 모형이라 한다.[^1]

$$
X_t=\mu t+\sigma W_t+\sum_{i=1}^{N_t}Y_i
$$

$W_t$ 는 [Brown 운동](brownian-motion.md), $N_t$ 는 강도 $\lambda$ 인 [Poisson 과정](poisson-process.md)이고, 도약 크기 $Y_i$ 는 서로 독립이며 다음 밀도를 따른다.

$$
f(y)=p\thinspace\eta_1e^{-\eta_1y}\thinspace\mathbf 1_{y\ge 0}+q\thinspace\eta_2e^{\eta_2y}\thinspace\mathbf 1_{y\lt 0}
$$

$p+q=1$, $\eta_1\gt 1$, $\eta_2\gt 0$ 이다. $p$ 는 위쪽 도약의 확률이고, 위쪽 도약의 평균은 $1/\eta_1$, 아래쪽 도약의 평균 크기는 $1/\eta_2$ 다. 직관 절의 예는 $\lambda=1$, $p=0.4$, $\eta_1=20$, $\eta_2=10$ 이다. $\eta_1\gt 1$ 은 $E\lbrack e^{Y}\rbrack$ 가 유한하기 위한 조건이다. $\eta_1\le 1$ 이면 $e^{y}\eta_1e^{-\eta_1y}$ 의 적분이 발산하기 때문이다.

위험중립 측도 아래에서는 $e^{-rt}S_t$ 가 [Martingale](martingales.md) 이 되도록 표류를 다음으로 둔다. $\zeta$ 는 도약 한 번에 주가가 변하는 비율의 평균이다.

$$
\begin{aligned}
\mu&=r-\tfrac{1}{2}\sigma^2-\lambda\zeta\cr
\zeta&=E\lbrack e^{Y}\rbrack-1\cr
&=\frac{p\eta_1}{\eta_1-1}+\frac{q\eta_2}{\eta_2+1}-1
\end{aligned}
$$

직관 절의 예는 $\zeta=0.421+0.545-1\approx-0.034$ 이다.

# 성질

## 넘은 양의 무기억성

$Y$ 가 위쪽 지수분포를 따를 때, 모든 $a\ge 0$ 에 대해 $Y\ge a$ 라는 조건 아래 $Y-a$ 의 분포는 다시 평균 $1/\eta_1$ 인 지수분포다. 직관 절의 계산에서 $0.02$ 를 $a$ 로, $20$ 을 $\eta_1$ 로 바꾸면 된다. 따라서 $X_t$ 가 위쪽 도약으로 수준 $b$ 를 처음 넘으면, 넘은 양 $X_\tau-b$ 는 넘기 전의 경로와 독립이고 평균 $1/\eta_1$ 인 지수분포를 따른다. 연속 부분으로 넘으면 넘은 양은 $0$ 이다.

## 누적생성함수

$-\eta_2\lt x\lt\eta_1$ 에서 $E\lbrack e^{xX_t}\rbrack=e^{tG(x)}$ 이고, $G$ 는 다음과 같다.

$$
\begin{aligned}
G(x)&=\mu x+\tfrac{1}{2}\sigma^2x^2\cr
&\quad+\lambda\Bigl(\frac{p\eta_1}{\eta_1-x}+\frac{q\eta_2}{\eta_2+x}-1\Bigr)
\end{aligned}
$$

첫 줄은 연속 부분, 둘째 줄은 도약 부분에서 나온다. 둘째 줄의 괄호는 $E\lbrack e^{xY}\rbrack-1$ 이다. $X_t$ 는 [Lévy 과정](levy-processes.md)이고 $G$ 는 그 지수다.

$\sigma\gt 0$ 이고 $\alpha\gt 0$ 이면 방정식 $G(x)=\alpha$ 는 정확히 네 실근을 가진다.[^2] 양의 근 둘은 $0\lt\beta_1\lt\eta_1\lt\beta_2$ 로 $\eta_1$ 의 양쪽에, 음의 근 둘은 $-\eta_2$ 의 양쪽에 하나씩 있다. $G$ 가 $x\to\eta_1$ 에서 양쪽으로 무한대로 튀기 때문에 $\eta_1$ 을 사이에 두고 근이 갈린다.

## 첫 통과 시각

$\tau_b=\inf\lbrace t:X_t\ge b\rbrace$ 는 로그 수익률이 처음 $b\gt 0$ 이상이 되는 시각이다. 그 [Laplace 변환](laplace-transform.md)은 $G(x)=\alpha$ 의 두 양의 근 $\beta_1$, $\beta_2$ 로 다음과 같이 적힌다.[^2]

$$
\begin{aligned}
E\lbrack e^{-\alpha\tau_b}\rbrack
&=\frac{(\eta_1-\beta_1)\beta_2}{\eta_1(\beta_2-\beta_1)}\thinspace e^{-\beta_1b}\cr
&\quad+\frac{(\beta_2-\eta_1)\beta_1}{\eta_1(\beta_2-\beta_1)}\thinspace e^{-\beta_2b}
\end{aligned}
$$

$b\to 0$ 이면 두 계수의 합이 $1$ 이 되어, 연속 부분 때문에 출발하자마자 넘는다는 사실과 맞는다.

증명의 요지. $\exp(xX_t-G(x)t)$ 가 Martingale 이므로 $\tau_b$ 에서 선택적 정지를 쓴다. 넘은 양이 경로와 독립인 지수분포라는 무기억성으로, $e^{xX_{\tau_b}}$ 의 기댓값이 넘은 양이 $0$ 인 경우와 지수분포인 경우 두 가지로 나뉘고 $\tau_b$ 와 분리된다. $x=\beta_1$ 과 $x=\beta_2$ 에서 나온 두 식을 연립하면 두 경우의 확률이 정해진다. 장벽 옵션과 룩백 옵션의 가격은 이 변환을 수치적으로 역변환해 얻는다.

## 꼬리와 내재 변동성

$X_1$ 의 분포는 정규분포보다 꼬리가 두껍고, 꼬리의 감쇠는 위쪽이 $e^{-\eta_1y}$, 아래쪽이 $e^{-\eta_2\vert y\vert}$ 의 지수적 감쇠를 따른다. $\eta_2\lt\eta_1$ 이거나 $q\gt p$ 이면 아래쪽 꼬리가 더 두꺼워, Merton 모형처럼 낮은 행사가의 [내재 변동성](implied-volatility.md)이 크다.

# 활용

- 장벽 옵션과 룩백 옵션. 경로의 최댓값이나 최솟값에 따라 보수가 정해지는 옵션의 가격을 첫 통과 시각의 Laplace 변환으로 계산한다.
- 미국형 옵션의 근사. 행사 경계를 넘는 문제가 같은 무기억성으로 단순해져, 미국형 옵션 가격의 근사식이 나온다.
- 신용 위험. 기업 가치가 부채 수준 아래로 처음 내려가는 시각을 부도로 두는 모형에서, 아래쪽 도약으로 갑작스러운 부도를 넣으면서도 부도 확률이 계산된다.

[^1]: S. G. Kou, "A jump-diffusion model for option pricing", *Management Science* 48 (2002), 1086–1101.
[^2]: S. G. Kou and Hui Wang, "First passage times of a jump diffusion process", *Advances in Applied Probability* 35 (2003), 504–531.

# 연관 문서

## 선수지식

- [Merton 점프 확산 모형](merton-jump-diffusion.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
