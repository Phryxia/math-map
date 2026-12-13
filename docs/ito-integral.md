# Itô 적분

# 개요

**Itô 적분(Itô integral)** 은 무작위로 흔들리는 [Brown 운동](brownian-motion.md)에 대해 함수를 적분하는 방법이다. 주가처럼 매 순간 무작위로 흔들리는 양을 미분방정식으로 쓰려면 흔들림 $dB$ 에 대한 적분이 있어야 하는데, Brown 운동의 경로는 너무 들쭉날쭉해서 경로마다 보통의 적분을 할 수 없다. Itô 적분은 잘게 자른 구간마다 왼쪽 끝의 값을 곱해 더한 합의 평균제곱 극한으로 적분을 정의하고, 그 결과 [연쇄법칙](chain-rule.md)에 보정항이 붙은 Itô 공식을 얻는다.

# 직관

$\int_0^T B\thinspace dB$ 를 [Riemann–Stieltjes 적분](riemann-stieltjes-integral.md)처럼 계산하려 한다. $[0,T]$ 를 $0=t_0\lt t_1\lt\dots\lt t_n=T$ 로 $n$ 등분하고 $\Delta B_i=B_{t_{i+1}}-B_{t_i}$ 로 쓴다. 매끄러운 함수 $g$ 라면 조각마다 왼쪽 끝 값을 곱하든 오른쪽 끝 값을 곱하든 합이 $g(T)^2/2-g(0)^2/2$ 로 간다.

$B_0=0$ 이므로 $B_T^2$ 는 조각마다 늘어난 제곱의 합이다. 각 조각에서 $B_{t_{i+1}}=B_{t_i}+\Delta B_i$ 를 넣어 제곱을 펼친다.

$$
\begin{aligned}
B_T^2&=\sum_i\bigl(B_{t_{i+1}}^2-B_{t_i}^2\bigr)\cr
&=\sum_i\bigl(2B_{t_i}\Delta B_i+(\Delta B_i)^2\bigr)
\end{aligned}
$$

첫 줄을 풀면 왼쪽 끝 합이 나온다. 오른쪽 끝 합은 $B_{t_{i+1}}=B_{t_i}+\Delta B_i$ 라 왼쪽 끝 합에 $\sum_i(\Delta B_i)^2$ 을 더한 것이다.

$$
\begin{aligned}
\sum_iB_{t_i}\Delta B_i&=\frac{B_T^2-\sum_i(\Delta B_i)^2}{2}\cr
\sum_iB_{t_{i+1}}\Delta B_i&=\frac{B_T^2+\sum_i(\Delta B_i)^2}{2}
\end{aligned}
$$

매끄러운 $g$ 에서는 $\sum_i(\Delta g_i)^2$ 이 $0$ 으로 가서 두 합이 같아진다. Brown 운동에서는 $\Delta B_i$ 의 분산이 $T/n$ 이므로 $\sum_i(\Delta B_i)^2$ 의 평균은 $T$ 이고 분산은 $2T^2/n$ 이어서, 이 합이 $T$ 로 간다. 그래서 왼쪽 끝 합은 $(B_T^2-T)/2$ 로, 오른쪽 끝 합은 $(B_T^2+T)/2$ 로 가고 두 값이 $T$ 만큼 다르다. 어느 점을 고르는지가 결과를 바꾼다.

왼쪽 끝을 고르면 $B_{t_i}$ 는 증분 $\Delta B_i$ 가 정해지기 전에 정해진 값이고 증분과 독립이다. 그래서 각 항의 기댓값이 $0$ 이고, 극한 $(B_T^2-T)/2$ 의 기댓값도 $0$ 이다. 이 선택으로 정한 적분이 Itô 적분이다.

같은 계산에서 $d(B^2)=2B\thinspace dB+dt$ 가 나오고, 보통의 연쇄법칙에 없는 $dt$ 는 $\sum_i(\Delta B_i)^2\to T$ 에서 온다. 이 규칙을 $(dB)^2=dt$ 로 줄여 쓴다.

# 정의

## 여과와 적합 과정

$\mathcal F_t$ 는 $B_s$ ($s\le t$) 의 값으로 정해지는 사건 전체의 $\sigma$-대수이고, 족 $(\mathcal F_t)$ 를 Brown 운동의 **여과(filtration)** 라 한다. 과정 $H$ 의 값 $H_t$ 가 모든 $t$ 에서 $\mathcal F_t$-가측이면 $H$ 를 **적합(adapted)** 과정이라 한다. 시각 $t$ 까지의 경로만 보고 $H_t$ 가 정해진다는 뜻이다.

$H_t=B_t$ 와 $H_t=\max_{s\le t}B_s$ 는 적합 과정이다. $T\gt 0$ 을 고정하고 $H_t=B_T$ 로 둔 과정은 $t\lt T$ 에서 미래의 값을 쓰므로 적합 과정이 아니다.

## 단순 과정의 적분

**단순 과정(simple process)** 은 $0=t_0\lt\dots\lt t_n=T$ 와 $\mathcal F_{t_i}$-가측인 [확률변수](random-variables.md) $H_{t_i}$ 에 대해 $[t_i,t_{i+1})$ 에서 값이 $H_{t_i}$ 인 과정이다. 그 적분을 다음 합으로 정의한다.

$$
\int_0^TH_s\thinspace dB_s=\sum_{i}H_{t_i}\big(B_{t_{i+1}}-B_{t_i}\big)
$$

$T=1$ 이고 $t_1=1/2$ 이며 $H_{t_i}=B_{t_i}$ 이면 적분은 다음과 같다.

$$
B_0(B_{1/2}-B_0)+B_{1/2}(B_1-B_{1/2})=B_{1/2}(B_1-B_{1/2})
$$

직관 절의 왼쪽 끝 합이 이 적분이다.

## Itô 적분

$\int_0^T\mathbb E\lbrack H_s^2\rbrack\thinspace ds\lt\infty$ 인 적합 과정 $H$ 에 대해, $H$ 에 평균제곱으로 다가가는 단순 과정 $H^{(n)}$ 을 잡는다. 곧 다음이 성립하게 잡는다.

$$
\mathbb E\int_0^T\bigl(H(s)-H^{(n)}(s)\bigr)^2\thinspace ds\to 0
$$

각 $H^{(n)}$ 의 적분은 앞 절의 합이다. 그 적분들의 평균제곱 극한이 **Itô 적분** $\int_0^TH_s\thinspace dB_s$ 다. 극한이 존재하고 $H^{(n)}$ 의 선택에 의존하지 않는 것은 성질 절의 Itô 등거리로 증명된다.

$H=B$ 이면 직관 절의 계산에서 $\int_0^TB_s\thinspace dB_s=(B_T^2-T)/2$ 다.

## Itô 과정과 확률미분방정식

**Itô 과정(Itô process)** 은 적합 과정 $a$, $b$ 에 대해 다음 꼴로 적히는 과정이다.

$$
X_t = X_0 + \int_0^t a_s\thinspace ds + \int_0^t b_s\thinspace dB_s
$$

$a$ 를 표류항(drift), $b$ 를 확산계수(diffusion coefficient)라 한다. $X=B$ 는 $a=0$, $b=1$ 인 Itô 과정이다. 앞 절의 예에서 $B_t^2=t+2\int_0^tB_s\thinspace dB_s$ 이므로 $B^2$ 은 표류항이 $1$, 확산계수가 시각 $s$ 에서 $2B_s$ 인 Itô 과정이다.

$a$ 와 $b$ 가 $X$ 자신의 함수인 적분 등식

$$
X_t=X_0+\int_0^ta(s,X_s)\thinspace ds+\int_0^tb(s,X_s)\thinspace dB_s
$$

을 만족하는 $X$ 를 구하는 문제가 [확률미분방정식](stochastic-differential-equations.md)이다. $dS=\mu S\thinspace dt+\sigma S\thinspace dB$ 는 $a(s,x)=\mu x$, $b(s,x)=\sigma x$ 인 예다.

# 성질

## Itô 등거리

단순 과정 $H$ 에 대해 다음이 성립한다. 이 등식을 **Itô 등거리(Itô isometry)** 라 한다.

$$
\mathbb{E}\bigg\lbrack\Big(\int_0^TH_s\thinspace dB_s\Big)^2\bigg\rbrack=\mathbb{E}\bigg\lbrack\int_0^TH_s^2\thinspace ds\bigg\rbrack
$$

증명의 요지는 제곱을 전개하는 것이다. $i\lt j$ 인 교차항 $H_{t_i}\Delta B_iH_{t_j}\Delta B_j$ 는 $\Delta B_j$ 가 앞의 세 인수와 독립이라 기댓값이 $0$ 이고, 대각항의 기댓값은 $\mathbb E\lbrack H_{t_i}^2\rbrack(t_{i+1}-t_i)$ 다. 따라서 적분은 단순 과정의 공간에서 평균제곱 노름을 보존하는 [선형사상](linear-maps.md)이다. 단순 과정이 조밀하므로 이 사상이 유일하게 연장되고, 그 연장이 Itô 적분이다.

$H=B$ 이면 $\mathbb E\lbrack B_s^2\rbrack=s$ 라 우변은 $\int_0^Ts\thinspace ds=T^2/2$ 다. 좌변은 $(B_T^2-T)/2$ 의 제곱의 기댓값이고, 이 값의 평균이 $0$ 이므로 $\mathrm{Var}(B_T^2)/4$ 다. $B_T$ 는 $N(0,T)$ 라 $\mathbb E\lbrack B_T^4\rbrack=3T^2$ 이고 $\mathrm{Var}(B_T^2)=3T^2-T^2=2T^2$ 이므로, 좌변도 $T^2/2$ 로 같다.

확률미분방정식의 해의 존재와 유일성을 Picard 반복으로 증명할 때, 계수가 Lipschitz 이면 Itô 등거리로 반복이 평균제곱에서 수축한다.

## 기본 성질

- 선형이고, $\int_0^t H\thinspace dB$ 는 $t$ 에 대해 연속인 [martingale](martingales.md) 이다.
- 기댓값은 $0$ 이고 분산은 Itô 등거리로 계산된다.
- Itô 과정 $X$ 의 2차변동(quadratic variation)은 $d\langle X \rangle_t = b_t^2\thinspace dt$ 다. 확산계수 $b$ 가 경로의 거칠기를 정하고 표류항 $a$ 는 2차변동에 기여하지 않는다.
- Doob 최대부등식(Doob's maximal inequality)이 적용되어, 구간 전체에서 적분 값의 최댓값도 끝 시각의 분산의 $4$ 배로 묶인다.

$$
\mathbb E\Bigl\lbrack\sup_{t\le T}\Bigl(\int_0^tH\thinspace dB\Bigr)^2\Bigr\rbrack\le 4\thinspace\mathbb E\int_0^TH_s^2\thinspace ds
$$

## Itô 공식

**Itô 공식(Itô formula)** 은 다음 정리다. $X$ 가 앞의 Itô 과정이고 $f(t,x)$ 가 $t$ 에 대해 한 번, $x$ 에 대해 두 번 연속미분가능하면 다음이 성립한다.

$$
df(t,X_t)=\Big(\partial_tf+a_t\thinspace\partial_xf+\tfrac12 b_t^2\thinspace\partial_x^2f\Big)dt+b_t\thinspace\partial_xf\thinspace dB_t
$$

증명의 요지는 $f$ 를 2차까지 Taylor 전개하고 $(dB)^2=dt$, $dB\thinspace dt=0$, $(dt)^2=0$ 을 쓰는 것이다. $\tfrac12 b^2 \partial_x^2 f$ 항이 보통의 연쇄법칙과의 차이다. $f(x) = x^2$ 와 $X = B$ 를 넣으면 $d(B^2) = 2B\thinspace dB + dt$ 이고, 적분하면 $\int_0^TB\thinspace dB=(B_T^2-T)/2$ 가 다시 나온다.

## Stratonovich 적분

조각마다 중점 값 $(B_{t_i}+B_{t_{i+1}})/2$ 를 곱한 합의 극한을 **Stratonovich 적분(Stratonovich integral)** $\int f(B)\circ dB$ 라 한다. 직관 절의 두 합의 평균이므로 $\int_0^TB\circ dB=B_T^2/2$ 다. 일반적으로 다음이 성립한다.

$$
\int_0^Tf(B_s)\circ dB_s=\int_0^Tf(B_s)\thinspace dB_s+\frac12\int_0^Tf^\prime(B_s)\thinspace ds
$$

Stratonovich 적분은 보통의 연쇄법칙을 만족하지만 martingale 이 아니다.

## Itô 보정

$dS=\mu S\thinspace dt+\sigma S\thinspace dB$ 에 $f(x)=\log x$ 의 Itô 공식을 쓴다. $\partial_xf=1/x$, $\partial_x^2f=-1/x^2$ 이고 $a=\mu S$, $b=\sigma S$ 이므로 보정항이 $\tfrac12\sigma^2S^2\cdot(-1/S^2)=-\sigma^2/2$ 다.

$$
\begin{aligned}
d\log S&=(\mu-\sigma^2/2)\thinspace dt+\sigma\thinspace dB\cr
S_t&=S_0\exp\bigl((\mu-\sigma^2/2)t+\sigma B_t\bigr)
\end{aligned}
$$

보통의 연쇄법칙으로 변수분리하면 $-\sigma^2/2$ 가 나오지 않는다. 이 항 때문에 $\mathbb{E}\lbrack S_t\rbrack=S_0e^{\mu t}$ 이지만 $\log S_t$ 의 평균은 $\log S_0+(\mu-\sigma^2/2)t$ 다. 예를 들어 $\mu=0$, $\sigma=1$ 이면 주가의 평균은 그대로인데 로그 주가는 시간당 $1/2$ 씩 내려간다.

## 지수 martingale 과 측도변환

적합 과정 $\theta$ 로 만든 다음 과정 $M$ 을 본다.

$$
M_t = \exp\Bigl(\int_0^t \theta\thinspace dB - \tfrac12 \int_0^t \theta^2\thinspace ds\Bigr)
$$

$-\tfrac12\int\theta^2\thinspace ds$ 는 Itô 공식의 보정항을 미리 상쇄하는 몫이다. $\theta$ 가 상수이면 $dM=\theta M\thinspace dB$ 라 $dt$ 항이 없다. $\theta$ 가 무작위이면 다음 Novikov 조건(Novikov condition)이 성립할 때 $M$ 이 martingale 이다.

$$
\mathbb E\Bigl\lbrack\exp\Bigl(\tfrac12\int_0^T\theta^2\thinspace ds\Bigr)\Bigr\rbrack\lt\infty
$$

이 $M_T$ 를 밀도로 삼아 확률측도를 바꾸면 Brown 운동에 표류를 더하거나 뺄 수 있다. 이것이 [Girsanov 정리](girsanov.md)이고, [측도변환](change-of-measure.md)의 밀도 변경을 연속시간 과정에 적용한 것이다.

# 활용

## 금융

주가를 [기하 Brown 운동](geometric-brownian-motion.md)으로 모형화하고 파생상품의 가치에 Itô 공식을 적용하면 무작위 항을 상쇄하는 복제 포트폴리오를 구성할 수 있다. 남는 식이 [Black–Scholes 방정식](black-scholes-equation.md)이다. Girsanov 정리로 바꾼 위험중립측도(risk-neutral measure)에서 기댓값을 취하면 가격 공식이 나온다.

## 편미분방정식과의 대응

[Feynman–Kac 공식](feynman-kac.md)은 포물형 편미분방정식의 해를 확산 과정의 기댓값으로 표현한다. 해에 Itô 공식을 적용하면 방정식 때문에 $dt$ 항이 사라지고, 남은 확률적분이 martingale 이므로 기댓값만 남는다.

# 연관 문서

## 선수지식

- [Brown 운동](brownian-motion.md)
- [Riemann–Stieltjes 적분](riemann-stieltjes-integral.md)

## 더 알아보기

### 적분자의 확장

- [Semimartingale](semimartingales.md)
- [국소 시간](local-time.md)

### Brown 운동 위의 정리

- [Martingale 표현 정리](martingale-representation-theorem.md)
- [Girsanov 정리](girsanov.md)

### 방정식

- [확률미분방정식](stochastic-differential-equations.md)
- [Wasserstein 기울기 흐름](wasserstein-gradient-flow.md)

#probability #analysis
