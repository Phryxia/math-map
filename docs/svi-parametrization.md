# SVI 매개화

# 개요

**SVI 매개화(stochastic volatility inspired parametrization)** 는 만기 하나의 [내재 변동성](implied-volatility.md) 곡선을 모수 다섯 개의 식으로 나타내는 방법이다. 시장에서는 행사가 몇 개의 옵션만 거래되지만, 그 사이와 바깥 행사가의 가격도 필요하다. 관측점을 아무 곡선으로나 이으면 그 곡선에서 계산한 옵션 가격에 차익 거래가 생길 수 있다.

SVI 는 총 내재 분산을 로그 행사가의 쌍곡선 꼴로 둔다. 날개가 선형으로 자라는 모양이 이론의 결과와 맞고, 모수의 조건으로 차익 거래 없음을 확인한다.

# 직관

주가가 $100$ 이고 이자가 없는 주식의 1 년 만기 옵션이 행사가 $80$, $100$, $120$ 에서 내재 변동성 26.0%, 20.0%, 18.9% 로 거래된다. 행사가 $60$ 이나 $150$ 의 옵션 가격을 정하려면 세 점 밖으로 곡선을 늘여야 한다.

로그 행사가 $k=\log(K/100)$ 와 총 내재 분산 $w=\sigma^2T$ 로 다시 적으면 세 점은 $w=0.0676$, $0.0400$, $0.0357$ 이다. 이 점들을 왼쪽은 가파르게, 오른쪽은 완만하게 올라가는 쌍곡선 하나로 이으면, 행사가 $60$ 에서 33.8%, $150$ 에서 20.0% 가 나온다. 쌍곡선의 두 점근선이 곧 두 날개의 기울기이고, 왼쪽이 $0.17$, 오른쪽이 $0.03$ 이다.

# 정의

## SVI 곡선

만기 $T$ 에서 총 내재 분산을 로그 행사가 $k=\log(K/F)$ 의 함수로 다음과 같이 둔다.[^1]

$$
w(k)=a+b\Bigl(\rho(k-m)+\sqrt{(k-m)^2+s^2}\Bigr)
$$

모수는 $a\in\mathbb R$, $b\ge 0$, $\lvert\rho\rvert\lt 1$, $m\in\mathbb R$, $s\gt 0$ 이다. $a$ 는 높이, $b$ 는 날개의 기울기, $\rho$ 는 좌우의 비대칭, $m$ 은 가로 위치, $s$ 는 가운데의 둥근 정도를 정한다. 직관 절의 곡선은 $a=0.025$, $b=0.1$, $\rho=-0.7$, $m=0$, $s=0.15$ 다.

# 성질

## 날개의 기울기

$k\to\pm\infty$ 에서 $w(k)$ 는 기울기 $b(1+\rho)$ 와 $-b(1-\rho)$ 인 직선에 다가간다. 차익 거래가 없는 곡면에서 총 내재 분산의 기울기는 2 이하이므로, Lee 모멘트 공식(Lee's moment formula)에서 다음 조건이 나온다.

$$
b(1+\lvert\rho\rvert)\le 2
$$

직관 절의 곡선은 $b(1+\lvert\rho\rvert)=0.17$ 이다. 다항식으로 이은 곡선은 날개가 이차 이상으로 자라 이 조건을 어긴다.

## 최솟값

$w$ 는 $k$ 의 볼록함수이고 최솟값은 $a+bs\sqrt{1-\rho^2}$ 이다. 이 값이 $0$ 이상이어야 모든 행사가에서 분산이 음수가 아니다. 직관 절의 곡선은 최솟값이 약 $0.0357$ 이다.

## 나비 차익 거래가 없을 조건

곡선에서 계산한 콜 가격을 행사가로 두 번 미분한 값, 곧 만기 주가의 밀도가 음수가 아니어야 한다. 총 내재 분산으로 쓰면 모든 $k$ 에서 다음 $g(k)$ 가 $0$ 이상인 것과 같다.[^2]

$$
g(k)=\Bigl(1-\frac{kw'}{2w}\Bigr)^2-\frac{w'^2}{4}\Bigl(\frac{1}{w}+\frac{1}{4}\Bigr)+\frac{w''}{2}
$$

SVI 의 모수가 이 조건을 늘 만족하지는 않으므로, 모수를 맞출 때 $g\ge 0$ 을 제약으로 건다.

## 만기 방향으로의 확장

만기마다 따로 맞춘 곡선은 만기 방향의 차익 거래 조건, 곧 $k$ 를 고정할 때 $w$ 가 $T$ 에 대해 감소하지 않는다는 조건을 어길 수 있다. 등가격 총 분산 $\theta\_T$ 와 함수 $\varphi$ 로 모든 만기를 한 식에 넣은 꼴을 SSVI(surface SVI)라 한다.[^2]

$$
w(k,\theta)=\frac{\theta}{2}\Bigl(1+\rho\varphi(\theta)k+\sqrt{(\varphi(\theta)k+\rho)^2+1-\rho^2}\Bigr)
$$

$\theta\_T$ 가 증가하고 $\varphi$ 가 몇 가지 부등식을 만족하면 만기와 행사가 두 방향 모두 차익 거래가 없다.

## Heston 모형과의 관계

[Heston 모형](heston-model.md)에서 만기가 길어질 때 내재 분산의 극한이 정확히 SVI 꼴이다.[^3] 이름의 "확률적 변동성에서 착안한" 은 여기서 왔다.

# 활용

- 곡면의 보간과 외삽. 거래되는 행사가의 내재 변동성에 모수를 맞추고, 그 밖의 행사가는 식으로 계산한다.
- 국소 변동성의 입력. [국소 변동성 모형](local-volatility.md)의 Dupire 공식은 콜 가격의 이계도함수가 필요하므로, 매끄럽고 차익 거래가 없는 SVI 곡면에서 계산한다.
- 분산 스왑. [분산 스왑](variance-swaps.md)의 공정 행사가는 먼 행사가의 옵션에도 의존하므로, 날개를 어떻게 늘였는지가 값을 바꾼다. SVI 는 선형 날개로 그 적분을 유한하게 한다.

[^1]: Jim Gatheral, "A parsimonious arbitrage-free implied volatility parameterization with application to the valuation of volatility derivatives", presentation at Global Derivatives & Risk Management, Madrid, 2004.
[^2]: Jim Gatheral and Antoine Jacquier, "Arbitrage-free SVI volatility surfaces", *Quantitative Finance* 14 (2014), 59–71.
[^3]: Jim Gatheral and Antoine Jacquier, "Convergence of Heston to SVI", *Quantitative Finance* 11 (2011), 1129–1132.

# 연관 문서

## 선수지식

- [내재 변동성](implied-volatility.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
