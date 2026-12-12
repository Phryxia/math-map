# Margrabe 공식

# 개요

**Margrabe 공식(Margrabe's formula)** 은 만기에 한 자산을 내주고 다른 자산을 받을 권리, 곧 교환 옵션(exchange option)의 가격 공식이다. 두 주식이 오늘 모두 $100$ 이고, 1 년 뒤 B 주식 한 주를 내고 A 주식 한 주를 받을 권리가 있으면, 보수는 1 년 뒤 두 주가의 차이가 양수일 때 그 차이다. 행사가가 고정된 수가 아니라 무작위 주가여서 [Black–Scholes 방정식](black-scholes-equation.md)의 공식을 그대로 쓸 수 없다. 가격을 B 주식 몇 주분인지로 재면 행사가가 $1$ 로 고정되고, Black–Scholes 공식 하나로 가격이 나온다.

# 직관

A 주식의 변동성이 30%, B 주식의 변동성이 20%, 두 주가의 상관이 $0.5$ 다. 만기 보수는 $(S\_A-S\_B)^+$ 다. 모든 가격을 원 대신 B 주식의 몇 주분으로 적으면 보수는 $S\_B\times(S\_A/S\_B-1)^+$ 이고, B 주식 몇 주분으로는 $(S\_A/S\_B-1)^+$ 다. 이것은 비율 $S\_A/S\_B$ 에 대한 행사가 $1$ 의 콜이다.

B 주식을 단위로 쓰는 세계에서 B 주식 자체는 늘 $1$ 이므로 이자가 없는 세계와 같다. 비율 $S\_A/S\_B$ 는 그 세계에서 표류 없이 움직이고, 로그의 분산은 1 년에 다음과 같다.

$$
0.3^2+0.2^2-2\times 0.5\times 0.3\times 0.2=0.07
$$

변동성 $\sqrt{0.07}\approx 0.265$, 이자 $0$, 주가와 행사가가 모두 $1$ 인 콜의 Black–Scholes 가격은 $0.1052$ 이다. B 주식이 오늘 $100$ 이므로 교환 옵션의 가격은 $10.52$ 다.

두 주가가 함께 움직일수록 비율이 덜 흔들려 가격이 내려간다. 상관이 $0$ 이면 $14.31$, $0.9$ 이면 $5.91$ 이다. 금리는 계산에 한 번도 나오지 않았다.

# 정의

## 교환 옵션

두 자산의 가격 $S\_1$, $S\_2$ 가 위험 중립 측도 아래에서 다음을 따른다.

$$
dS_i=rS_i\thinspace dt+\sigma_iS_i\thinspace dW_i,\qquad dW_1\thinspace dW_2=\rho\thinspace dt
$$

만기 $T$ 에 $(S\_1(T)-S\_2(T))^+$ 를 주는 계약을 교환 옵션이라 한다. 두 자산은 배당이 없다. 직관 절의 예는 $S\_1(0)=S\_2(0)=100$, $\sigma\_1=0.3$, $\sigma\_2=0.2$, $\rho=0.5$, $T=1$ 이다.

## Margrabe 공식

교환 옵션의 오늘 가격은 다음과 같다.[^1]

$$
V=S_1(0)\Phi(d_1)-S_2(0)\Phi(d_2),\qquad d_{1,2}=\frac{\log(S_1(0)/S_2(0))\pm\sigma^2T/2}{\sigma\sqrt T}
$$

$\Phi$ 는 표준 [정규분포](normal-distribution.md)의 분포함수이고 $\sigma$ 는 비율의 변동성이다.

$$
\sigma^2=\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2
$$

직관 절의 예는 $\sigma^2=0.07$, $d\_{1,2}=\pm 0.132$ 이고 가격은 다음과 같다.

$$
V=100\bigl(\Phi(0.132)-\Phi(-0.132)\bigr)\approx 10.52
$$

# 성질

## 기준 자산의 교체

자산 $S\_2$ 를 기준 자산으로 삼아, 모든 거래 자산의 가격을 $S\_2$ 로 나눈 값이 [Martingale](martingales.md) 이 되는 측도 $Q^{(2)}$ 를 잡는다. 위험 중립 측도에서 이 측도로의 밀도는 $S\_2(T)e^{-rT}/S\_2(0)$ 이다.

증명의 요지. 교환 옵션의 가격은 다음과 같다.

$$
V=S_2(0)\thinspace E^{(2)}\Bigl\lbrack\Bigl(\frac{S_1(T)}{S_2(T)}-1\Bigr)^+\Bigr\rbrack
$$

[Girsanov 정리](girsanov.md)로 $Q^{(2)}$ 아래의 비율 $X=S\_1/S\_2$ 를 계산하면 $dX=X(\sigma\_1dW\_1^{(2)}-\sigma\_2dW\_2^{(2)})$ 로 표류가 없고, 변동성이 위의 $\sigma$ 인 [기하 Brown 운동](geometric-brownian-motion.md)이다. 기댓값은 이자율 $0$, 행사가 $1$ 인 Black–Scholes 콜의 가격이다.

## 금리와 무관함

공식에 무위험 수익률 $r$ 이 없다. 두 자산이 같은 $r$ 로 자라므로 비율에서 $r$ 이 지워진다. $S\_2$ 를 무위험 채권 $Ke^{-r(T-t)}$ 로 바꾸면 $\sigma\_2=0$ 이고 공식이 Black–Scholes 공식이 된다.

## 헤지와 대칭

가격이 $S\_1$, $S\_2$ 의 1 차 동차함수이므로 $V=S\_1\partial\_{S\_1}V+S\_2\partial\_{S\_2}V$ 이다. 교환 옵션은 첫 자산 $\Phi(d\_1)$ 주를 사고 둘째 자산 $\Phi(d\_2)$ 주를 판 포트폴리오로 복제되고, 그 비용이 가격이다. 두 자산의 자리를 바꾼 교환 옵션과의 차이는 $V\_{12}-V\_{21}=S\_1(0)-S\_2(0)$ 으로, 콜과 풋의 관계와 같은 꼴이다.

배당이 없으면 미국형 교환 옵션도 만기 전에 행사하지 않는다. 행사하면 $S\_1-S\_2$ 를 받지만, [Jensen 부등식](jensen-inequality.md)으로 보유 가치 $V$ 가 언제나 $(S\_1-S\_2)^+$ 이상이다.

# 활용

- 성과 비교 옵션. 한 주식이 다른 주식이나 지수보다 오른 만큼을 주는 계약은 교환 옵션이고, 상관이 가격을 정한다.
- 스프레드 옵션. 원유와 정제유처럼 두 가격의 차이에 행사가 $K$ 를 붙인 계약 $(S\_1-S\_2-K)^+$ 는 $K=0$ 일 때 교환 옵션이다. $K\ne 0$ 이면 닫힌 꼴이 없고, $S\_2+K$ 를 한 자산처럼 다루는 Kirk 근사(Kirk's approximation)를 쓴다.
- 최댓값 옵션. 만기에 둘 가운데 큰 쪽을 주는 계약 $\max(S\_1,S\_2)=S\_2+(S\_1-S\_2)^+$ 의 가격은 $S\_2(0)+V$ 다.
- 기준 자산 교체의 예. 금리 모형의 선도 측도, [LIBOR 시장 모형](libor-market-model.md)(London interbank offered rate)의 측도 변환이 같은 계산을 할인채를 기준 자산으로 삼아 한다.

[^1]: William Margrabe, "The value of an option to exchange one asset for another", *Journal of Finance* 33 (1978), 177–186.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
