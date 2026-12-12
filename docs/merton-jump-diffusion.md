# Merton 점프 확산 모형

# 개요

**Merton 점프 확산 모형(Merton jump-diffusion model)** 은 주가가 평소에는 연속적으로 흔들리다가 드물게 한 번에 크게 뛰거나 떨어진다고 두는 옵션 가격 모형이다. 실적 발표나 사고가 있는 날 주가는 하룻밤에 10% 씩 떨어지기도 하는데, 연속 경로만 허용하는 [Black–Scholes 방정식](black-scholes-equation.md)의 주가는 이런 움직임을 거의 내지 못한다. 이 모형은 연속 부분에 [복합 Poisson 과정](compound-poisson-process.md)으로 정규분포 크기의 도약을 더하고, 옵션 가격을 도약 횟수별 Black–Scholes 가격의 가중합으로 계산한다.

# 직관

주가가 $100$ 이고 평소 변동성은 15% 라 하자. 여기에 평균 2 년에 한 번, 로그 주가가 평균 $-0.1$, 표준편차 $0.1$ 인 정규분포만큼 한 번에 움직이는 사건이 있다고 하자. 무위험 수익률은 $0$ 이다.

3 개월 안에 도약이 일어나지 않을 확률은 $e^{-0.5\times 0.25}\approx 0.88$ 이다. 이 경우 만기 로그 주가는 변동성 15% 의 정규분포를 따른다. 도약이 한 번 일어나면 평균이 $0.1$ 만큼 내려가고 분산이 $0.1^2$ 만큼 커진 정규분포가 된다. 만기 주가의 분포는 이런 정규분포들을 도약 횟수의 확률로 섞은 것이고, 왼쪽 꼬리가 두껍다.

그래서 주가가 크게 떨어져야 값이 생기는 낮은 행사가의 옵션이 비싸진다. 3 개월 만기 콜의 [내재 변동성](implied-volatility.md)은 행사가 $80$ 에서 23.2%, $100$ 에서 17.0%, $120$ 에서 16.2% 다. 만기가 1 년이면 18.9%, 17.5%, 16.9% 로 기울기가 완만해진다. 만기가 길수록 도약 여러 번과 연속 흔들림이 더해져 분포가 정규분포에 가까워진다.

# 정의

## 주가의 동역학

$W\_t$ 를 [Brown 운동](brownian-motion.md), $N\_t$ 를 강도 $\lambda$ 인 [Poisson 과정](poisson-process.md), $Y\_1,Y\_2,\dots$ 를 평균 $m$, 분산 $\delta^2$ 인 정규분포를 따르는 독립 확률변수라 하고 셋은 서로 독립이라 한다. 위험중립 측도 아래에서 주가를 다음으로 정한 모형을 Merton 점프 확산 모형이라 한다.[^1]

$$
S_t=S_0\exp\Bigl(\bigl(r-\lambda k-\tfrac{1}{2}\sigma^2\bigr)t+\sigma W_t+\sum_{i=1}^{N_t}Y_i\Bigr)
$$

$k=E\lbrack e^{Y\_i}-1\rbrack=e^{m+\delta^2/2}-1$ 은 도약 한 번에 주가가 변하는 비율의 평균이다. 표류에서 $\lambda k$ 를 빼면 $e^{-rt}S\_t$ 가 [Martingale](martingales.md) 이 된다. 직관 절의 예는 $\sigma=0.15$, $\lambda=0.5$, $m=-0.1$, $\delta=0.1$ 이고, $k\approx-0.091$ 이다.

같은 모형을 미분 꼴로 쓰면 다음과 같다. $dN\_t=1$ 인 순간에 주가가 $e^{Y\_i}$ 배가 된다.

$$
\frac{dS_t}{S_{t-}}=(r-\lambda k)\thinspace dt+\sigma\thinspace dW_t+\bigl(e^{Y_{N_t}}-1\bigr)\thinspace dN_t
$$

# 성질

## 가격 공식

만기 $T$, 행사가 $K$ 인 유럽형 콜의 가격은 다음과 같다.[^1]

$$
C=\sum_{n=0}^{\infty}\frac{e^{-\lambda'T}(\lambda'T)^n}{n!}\thinspace C_{\mathrm{BS}}(S_0,K,T;\sigma_n,r_n)
$$

$C\_{\mathrm{BS}}(S\_0,K,T;\sigma,r)$ 은 Black–Scholes 콜 가격이고, 나머지 기호는 다음과 같다.

$$
\lambda'=\lambda(1+k),\qquad\sigma_n^2=\sigma^2+\frac{n\delta^2}{T},\qquad r_n=r-\lambda k+\frac{n\log(1+k)}{T}
$$

증명의 요지. $N\_T=n$ 으로 조건을 걸면 $\log S\_T$ 는 분산이 $\sigma^2T+n\delta^2$ 인 정규분포이므로, 조건부 가격은 변동성 $\sigma\_n$ 의 Black–Scholes 가격이다. 평균을 맞추도록 수익률을 $r\_n$ 으로 바꾸면 할인 인자가 달라지고, 그 차이를 $N\_T$ 의 확률에 넣으면 강도가 $\lambda'$ 인 Poisson 확률이 된다. 직관 절의 내재 변동성은 이 급수를 $n=60$ 까지 더해 계산했다.

## 특성함수

$X\_T=\log S\_T$ 의 [특성함수](characteristic-functions.md)는 다음과 같다.

$$
\begin{aligned}
\log E\lbrack e^{iuX_T}\rbrack&=iu\bigl(\log S_0+(r-\lambda k-\tfrac{1}{2}\sigma^2)T\bigr)\cr
&\quad-\tfrac{1}{2}\sigma^2u^2T+\lambda T\bigl(e^{ium-\delta^2u^2/2}-1\bigr)
\end{aligned}
$$

지수가 $T$ 에 대해 일차이므로 $X\_t$ 는 [Lévy 과정](levy-processes.md)이고, 마지막 항이 도약 부분이다. Fourier 방법으로 콜 가격을 계산할 때 이 식을 쓴다.

## 불완전 시장

도약의 크기가 연속분포를 따르므로 주식과 채권만으로는 옵션의 보수를 복제할 수 없다. 도약 직전의 포지션을 어떻게 잡아도 도약 크기에 따라 손익이 남는다. 따라서 위험중립 측도가 하나로 정해지지 않는다. Merton 은 도약 위험이 시장 전체와 상관이 없어 분산 투자로 없앨 수 있다고 가정해, 실제 측도와 같은 $\lambda$, $m$, $\delta$ 를 위험중립 측도에서도 썼다.[^1]

## 내재 변동성의 만기 구조

$m\lt 0$ 이면 왼쪽 꼬리가 두꺼워 내재 변동성이 행사가에 대해 내려간다. 만기 $T$ 동안의 도약 횟수의 평균은 $\lambda T$ 이고, $T$ 가 커지면 도약들의 합과 연속 부분이 함께 정규분포에 가까워진다. 그래서 기울기는 만기가 짧을수록 가파르고 만기가 길어지면 완만해진다. 직관 절의 두 만기가 이 차이를 보인다.

# 활용

- 짧은 만기의 옵션. 만기가 몇 주인 옵션에서 낮은 행사가의 내재 변동성이 크게 오르는 모양은 연속 경로의 확률적 변동성 모형으로는 맞추기 어렵고, 도약 항이 이 모양을 낸다.[^3]
- 도약 분포의 변형. 도약 크기를 위아래로 다른 지수분포로 둔 [Kou 모형](kou-model.md)은 가격 공식이 닫힌 꼴로 남으면서 [장벽 옵션](barrier-options.md) 가격도 계산된다.[^2]
- 확률적 변동성과의 결합. [Heston 모형](heston-model.md)에 같은 도약 항을 더한 모형은 특성함수가 두 모형의 특성함수의 곱이 되어, 짧은 만기와 긴 만기의 곡선을 함께 맞춘다.
- 신용 위험. 도약 크기를 주가가 $0$ 이 되는 것으로 두면 부도가 강도 $\lambda$ 로 일어나는 모형이 된다.

[^1]: Robert C. Merton, "Option pricing when underlying stock returns are discontinuous", *Journal of Financial Economics* 3 (1976), 125–144.
[^2]: S. G. Kou, "A jump-diffusion model for option pricing", *Management Science* 48 (2002), 1086–1101.
[^3]: Jim Gatheral, *The Volatility Surface: A Practitioner's Guide*, Wiley, 2006, Chapter 5.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)
- [복합 Poisson 과정](compound-poisson-process.md)

## 더 알아보기

- [Kou 모형](kou-model.md)
- [Variance gamma 모형](variance-gamma-model.md)

#probability #analysis
