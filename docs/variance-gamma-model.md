# Variance gamma 모형

# 개요

**Variance gamma 모형(variance gamma model)** 은 로그 주가를 거래 활동의 양으로 잰 시계 위의 Brown 운동으로 두는 주가 모형이다. 이 시계는 감마분포를 따르는 양만큼 무작위로 간다. 주식의 하루 수익률은 대부분 작다가 가끔 크게 튀어, 같은 분산의 정규분포보다 가운데가 뾰족하고 꼬리가 두껍다. 거래가 몰린 날은 시계가 많이 가고 조용한 날은 조금 가므로, 정규분포를 거래량이 다른 날들로 섞은 분포가 나온다.

이 모형은 모수 셋으로 분산, 비대칭, 꼬리의 두께를 정하고, 특성함수가 닫힌 꼴이어서 옵션 가격을 [Fourier 변환](fourier-transform.md)으로 계산한다.

# 직관

달력으로 한 달은 $1/12$ 년이지만, 그 달의 거래 활동은 평균이 $1/12$ 이고 분산이 $0.2\times 1/12$ 인 감마분포의 양 $G$ 라 하자. 로그 주가는 이 활동량을 시간으로 삼아 변동성 $0.2$ 의 [Brown 운동](brownian-motion.md)처럼 움직인다. 곧 $G$ 가 주어지면 한 달 수익률은 평균 $0$, 분산 $0.04\thinspace G$ 인 정규분포다. 활동이 많은 달에는 수익률의 분산이 크고 적은 달에는 작다.

한 달 수익률의 분산은 조건부 분산의 평균인 $0.04\times E\lbrack G\rbrack=0.04/12$ 로, 활동량이 늘 $1/12$ 인 정규분포의 경우와 같다.

첨도는 다르다. 평균이 $0$ 이고 조건부 분산이 $V$ 인 정규분포를 섞으면 넷째 적률은 $3E\lbrack V^2\rbrack$ 이므로 초과 첨도는 다음과 같다.

$$
\begin{aligned}
\frac{3E\lbrack V^2\rbrack}{E\lbrack V\rbrack^2}-3
&=\frac{3\thinspace\mathrm{Var}(V)}{E\lbrack V\rbrack^2}
=\frac{3\thinspace\mathrm{Var}(G)}{E\lbrack G\rbrack^2}\cr
&=\frac{3\times 0.2/12}{(1/12)^2}=7.2
\end{aligned}
$$

$V=0.04\thinspace G$ 의 상수배는 분자와 분모에서 지워진다. 1 년이면 같은 계산에서 $E\lbrack G\rbrack=1$, $\mathrm{Var}(G)=0.2$ 라 초과 첨도가 $0.6$ 으로 줄어든다. 짧은 기간의 수익률일수록 꼬리가 두껍다.

# 정의

## 감마 과정

$G_0=0$ 이고, 독립 정상 증분을 가지며, $G_t$ 가 평균 $t$, 분산 $\nu t$ 인 [감마분포](gamma-distribution.md)를 따르는 증가 과정을 감마 과정이라 한다. 모양 모수로 쓰면 $G_t$ 는 모양 $t/\nu$, 척도 $\nu$ 인 감마분포다. 직관 절의 예는 $\nu=0.2$ 다.

## Variance gamma 과정

감마 과정 $G$ 와 독립인 Brown 운동 $W$ 에 대해 다음 과정을 variance gamma 과정이라 한다.[^1]

$$
X_t=\theta G_t+\sigma W_{G_t}
$$

$\sigma$ 는 활동량 단위의 변동성, $\theta$ 는 활동량 단위의 표류, $\nu$ 는 활동량의 분산 비율이다. 직관 절의 예는 $\sigma=0.2$, $\theta=0$, $\nu=0.2$ 다.

## Variance gamma 모형

위험 중립 측도 아래에서 주가를 다음과 같이 두는 모형을 variance gamma 모형이라 한다.[^2]

$$
\begin{aligned}
S_t&=S_0\exp\bigl((r+\omega)t+X_t\bigr)\cr
\omega&=\frac{1}{\nu}\log\Bigl(1-\theta\nu-\frac{\sigma^2\nu}{2}\Bigr)
\end{aligned}
$$

$r$ 은 무위험 이자율이다. $\omega$ 는 할인한 주가의 기댓값이 $S_0$ 으로 유지되게 하는 보정이다. 아래 특성함수에 $u=-i$ 를 넣으면 $E\lbrack e^{X_t}\rbrack=e^{-\omega t}$ 가 나오므로 $E\lbrack e^{\omega t+X_t}\rbrack=1$ 이다.

# 성질

## 특성함수

$G_t$ 가 주어지면 $X_t$ 는 평균 $\theta G_t$, 분산 $\sigma^2G_t$ 인 정규분포다. 그래서 조건부 특성함수는 $G_t$ 의 지수함수다.

$$
E\lbrack e^{iuX_t}\mid G_t\rbrack=\exp\Bigl(-\bigl(\tfrac{\sigma^2u^2}{2}-iu\theta\bigr)G_t\Bigr)
$$

모양 $t/\nu$, 척도 $\nu$ 인 감마분포의 [Laplace 변환](laplace-transform.md)은 $E\lbrack e^{-sG_t}\rbrack=(1+s\nu)^{-t/\nu}$ 다. 여기에 $s=\sigma^2u^2/2-iu\theta$ 를 넣어 평균을 내면 다음이 나온다.

$$
E\lbrack e^{iuX_t}\rbrack=\Bigl(1-iu\theta\nu+\frac{\sigma^2\nu u^2}{2}\Bigr)^{-t/\nu}
$$

이 식에서 $X$ 가 [Lévy 과정](levy-processes.md)이고, $\nu\to 0$ 이면 표류 $\theta$, 변동성 $\sigma$ 인 Brown 운동으로 간다.

## 적률

평균과 분산은 다음과 같다.

$$
\begin{aligned}
E\lbrack X_t\rbrack&=\theta t\cr
\mathrm{Var}(X_t)&=(\sigma^2+\nu\theta^2)t
\end{aligned}
$$

분산은 조건부 분산의 평균 $\sigma^2E\lbrack G_t\rbrack=\sigma^2t$ 와 조건부 평균의 분산 $\theta^2\mathrm{Var}(G_t)=\theta^2\nu t$ 의 합이다. $\theta=0$ 이면 왜도는 $0$ 이고 초과 첨도는 $3\nu/t$ 다. 초과 첨도가 $t$ 에 반비례하므로 짧은 기간의 수익률일수록 꼬리가 두껍다. $\theta\lt 0$ 이면 왼쪽 꼬리가 길어진다.

## 도약의 구조

$X$ 는 연속 부분이 없는 순수 도약 과정이고, Lévy 측도의 밀도는 다음과 같다.[^2]

$$
k(x)=\frac{1}{\nu\lvert x\rvert}\exp\Bigl(\frac{\theta x}{\sigma^2}-\frac{\lvert x\rvert}{\sigma}\sqrt{\frac{2}{\nu}+\frac{\theta^2}{\sigma^2}}\Bigr)
$$

$0$ 근처에서 $1/\lvert x\rvert$ 처럼 커지므로 작은 도약이 어느 구간에서나 무한히 많다. $\int\lvert x\rvert k(x)\thinspace dx\lt\infty$ 이므로 경로의 변동은 유한하다. 같은 과정을 두 독립 감마 과정의 차, 곧 오르는 도약의 합에서 내리는 도약의 합을 뺀 것으로도 쓸 수 있다. [Merton 점프 확산 모형](merton-jump-diffusion.md)의 도약은 유한 시간에 유한 번이라는 점에서 다르다.

## 옵션 가격

특성함수가 닫힌 꼴이므로 유럽형 콜의 가격을 행사가의 로그에 대한 Fourier 적분으로 쓰고 [고속 Fourier 변환](fft.md)으로 여러 행사가를 한꺼번에 계산한다.[^3] 감마 시계에 조건을 걸면 주가가 로그정규이므로, 가격을 Black–Scholes 공식을 감마분포로 평균 낸 적분으로도 쓸 수 있다.

# 활용

- 내재 변동성 곡선. $\theta\lt 0$ 이 낮은 행사가의 [내재 변동성](implied-volatility.md)을 높이고, $\nu$ 가 양쪽 날개를 들어 올린다. 만기가 짧을수록 곡선이 가파르다.
- 수익률 분포의 적합. 일별, 주별 주가 수익률의 뾰족한 가운데와 두꺼운 꼬리를 모수 셋으로 맞춘다.
- 시간 바꾸기. 거래 활동으로 시계를 바꾸는 생각은 감마 대신 다른 증가 과정을 쓰는 모형, 확률적 시간 변경 Lévy 모형으로 이어진다.
- 순수 도약 모형의 헤지. 연속 부분이 없으므로 주식과 채권만으로는 복제가 되지 않고, 여러 행사가의 옵션을 함께 써서 헤지한다.

[^1]: Dilip B. Madan and Eugene Seneta, "The variance gamma (V.G.) model for share market returns", *Journal of Business* 63 (1990), 511–524.
[^2]: Dilip B. Madan, Peter P. Carr, and Eric C. Chang, "The variance gamma process and option pricing", *European Finance Review* 2 (1998), 79–105.
[^3]: Peter Carr and Dilip B. Madan, "Option valuation using the fast Fourier transform", *Journal of Computational Finance* 2 (1999), 61–73.

# 연관 문서

## 선수지식

- [Lévy 과정](levy-processes.md)
- [Merton 점프 확산 모형](merton-jump-diffusion.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
