# 분산 스왑

# 개요

**분산 스왑(variance swap)** 은 만기에 주가의 실현 분산과 계약할 때 정한 값의 차이를 주고받는 계약이다. 1 년 동안 매일의 로그 수익률을 제곱해 평균 내고 연율로 바꾼 값이 실현 분산이고, 계약은 이 값이 $0.04$, 곧 변동성 20% 의 제곱보다 크면 그 차이만큼을 매수자에게 준다. 주가가 어느 방향으로 움직였는지와 상관없이 얼마나 크게 움직였는지에만 돈을 거는 계약이다.

계약할 때 정하는 값의 공정한 수준은 모든 행사가의 옵션을 행사가의 제곱에 반비례하는 양만큼 묶은 가격으로 정해진다. 그래서 오늘의 옵션 가격만으로 공정 행사가를 계산하고 복제한다.

# 직관

이자가 없다고 하자. 주가 $S\_t$ 의 변동성 $\sigma\_t$ 가 시각마다 무작위로 바뀌어도, 로그 주가에 [Itô 적분](ito-integral.md)의 공식을 쓰면 $d\log S\_t=dS\_t/S\_t-\sigma\_t^2dt/2$ 이므로 1 년 동안 쌓인 분산이 다음과 같이 적힌다.

$$
\int_0^1\sigma_t^2\thinspace dt=2\int_0^1\frac{dS_t}{S_t}-2\log\frac{S_1}{S_0}
$$

우변 첫 항은 매 순간 $2/S\_t$ 주를 들고 있는 매매의 손익이고, 이자가 없으면 그 기댓값이 $0$ 이다. 둘째 항은 만기 주가에만 의존하는 보수 $-2\log(S\_1/S\_0)$ 이고 유럽형 옵션들로 만들 수 있다. 실현 분산의 공정한 값은 이 보수의 가격이다.

변동성이 모든 행사가에서 20% 로 같으면 이 가격은 정확히 $0.04$ 다. 행사가 $80$ 에서 24.5%, $100$ 에서 20%, $120$ 에서 16.4% 처럼 낮은 행사가의 [내재 변동성](implied-volatility.md)이 크면 가격은 $0.0491$ 이고, 변동성으로는 22.2% 다. 낮은 행사가의 풋이 비싼 만큼 공정 행사가가 행사가 $100$ 의 내재 변동성보다 높아진다.

# 정의

## 실현 분산

관측일 $0,1,\dots,n$ 의 종가 $S\_0,\dots,S\_n$ 에서 **실현 분산(realized variance)** 은 다음과 같다.

$$
\sigma_R^2=\frac{A}{n}\sum_{i=1}^n\Bigl(\log\frac{S_i}{S_{i-1}}\Bigr)^2
$$

$A$ 는 1 년의 관측일 수이고 일별 관측이면 보통 $252$ 다. 관측 간격이 0 으로 가면 $\sigma\_R^2$ 는 로그 주가의 이차변동을 기간으로 나눈 값으로 간다.

## 분산 스왑

명목 금액 $N$, 행사가 $K\_{\mathrm{var}}$ 인 분산 스왑의 매수자는 만기에 $N(\sigma\_R^2-K\_{\mathrm{var}})$ 를 받는다. 계약 시점에 가치가 $0$ 이 되는 $K\_{\mathrm{var}}$ 를 **공정 분산 행사가(fair variance strike)** 라 한다. 직관 절의 두 경우는 $K\_{\mathrm{var}}=0.04$ 와 $0.0491$ 이다.

# 성질

## 로그 계약에 의한 복제

주가가 연속 경로를 갖고 $dS\_t=\sigma\_tS\_t\thinspace dW\_t$ 를 따르면, $\sigma\_t$ 가 어떤 적합 과정이든 다음이 성립한다.[^1]

$$
K_{\mathrm{var}}=\frac{1}{T}E\Bigl\lbrack\int_0^T\sigma_t^2\thinspace dt\Bigr\rbrack=-\frac{2}{T}E\Bigl\lbrack\log\frac{S_T}{S_0}\Bigr\rbrack
$$

직관 절의 Itô 공식에서 확률적분 항의 기댓값이 $0$ 이므로 나온다. 실현 분산을 복제하는 데 필요한 것은 $\sigma\_t$ 의 모형이 아니라 만기 보수 $-2\log(S\_T/S\_0)$ 를 주는 계약, 곧 **로그 계약(log contract)** 과 $2/S\_t$ 주를 들고 다시 맞추는 매매다.

## 옵션 묶음으로 쓴 공정 행사가

두 번 미분 가능한 $f$ 는 다음과 같이 분해된다. 이것을 Carr–Madan 분해(Carr–Madan spanning formula)라 한다.

$$
f(S_T)=f(S_0)+f'(S_0)(S_T-S_0)+\int_0^{S_0}f''(K)(K-S_T)^+dK+\int_{S_0}^\infty f''(K)(S_T-K)^+dK
$$

$f(x)=-2\log(x/S\_0)$ 이면 $f''(K)=2/K^2$ 이다. 이자가 없을 때 풋 가격 $P(K)$ 와 콜 가격 $C(K)$ 로 공정 행사가가 다음과 같이 나온다.[^2]

$$
K_{\mathrm{var}}=\frac{2}{T}\Bigl(\int_0^{S_0}\frac{P(K)}{K^2}dK+\int_{S_0}^\infty\frac{C(K)}{K^2}dK\Bigr)
$$

행사가가 낮을수록 큰 비중으로 풋을 담으므로, 낮은 행사가의 내재 변동성이 크면 공정 행사가가 커진다.

## 날개의 영향

공정 행사가는 거래가 드문 먼 행사가의 옵션에도 의존한다. 직관 절의 미소에서 행사가 $60$ 과 $150$ 사이의 옵션만 쓰면 적분값은 $0.0448$ 로, 전체 $0.0491$ 보다 작다. 먼 행사가를 어떻게 이어 붙이는지가 공정 행사가를 바꾼다.

## 도약에 의한 복제 오차

주가가 도약하면 Itô 공식에 도약마다 $2(e^J-1-J)-J^2$ 꼴의 항이 더해져 로그 계약이 실현 분산을 정확히 복제하지 못한다. $J$ 는 로그 주가의 도약 크기이고, 이 항은 $J$ 의 세제곱 차수로 작다. 큰 폭락이 있는 시장에서는 이 차이가 공정 행사가의 오차가 된다.

## 변동성 스왑

실현 변동성 $\sigma\_R$ 를 주고받는 변동성 스왑의 공정 행사가는 $E\lbrack\sigma\_R\rbrack$ 이다. 제곱근이 오목하므로 [Jensen 부등식](jensen-inequality.md)에 따라 $E\lbrack\sigma\_R\rbrack\le\sqrt{K\_{\mathrm{var}}}$ 이다. 둘의 차이는 실현 분산의 분산에 의존하므로 옵션 가격만으로는 정해지지 않는다.

# 활용

- 변동성 지수. VIX(CBOE Volatility Index)는 S&P 500 지수의 만기 30 일 옵션으로 공정 분산 행사가의 식을 계산하고 그 제곱근을 백분율로 낸 값이다.
- 변동성에 거는 거래. 델타 헤지한 옵션 하나는 주가가 행사가 근처에 있을 때만 변동성의 영향을 크게 받지만, 분산 스왑은 주가가 어디에 있든 같은 크기로 받는다.
- 내재 변동성과 실현 변동성의 차이. 공정 분산 행사가가 사후의 실현 분산보다 평균적으로 큰 정도를 분산 위험 프리미엄(variance risk premium)이라 하고, 옵션 매도자가 받는 보상의 크기로 잰다.
- 모형의 점검. [Heston 모형](heston-model.md)처럼 분산의 기댓값이 닫힌 꼴인 모형은 공정 분산 행사가를 바로 내므로, 시장의 분산 스왑 호가에 모형을 맞추는 데 쓴다.

[^1]: Kresimir Demeterfi, Emanuel Derman, Michael Kamal, and Joseph Zou, "A guide to volatility and variance swaps", *Journal of Derivatives* 6 (1999), 9–32.
[^2]: Peter Carr and Dilip Madan, "Towards a theory of volatility trading", in R. Jarrow (ed.), *Volatility*, Risk Books, 1998.

# 연관 문서

## 선수지식

- [내재 변동성](implied-volatility.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
