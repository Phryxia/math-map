# 기준 자산 변경

# 개요

**기준 자산 변경(change of numeraire)** 은 가격을 재는 단위를 현금에서 다른 거래 자산으로 바꾸고, 그 단위에 맞는 확률 측도로 가격을 기댓값으로 계산하는 방법이다. 주가 $100$ 인 주식의 행사가 $100$ 콜은 만기에 주식 한 주를 받고 $100$ 을 내는 계약이다. 주식을 받는 부분은 주식을 단위로, $100$ 을 내는 부분은 현금을 단위로 재면 각각이 확률 하나로 계산된다.

[Black–Scholes 방정식](black-scholes-equation.md)의 콜 공식 $S_0\Phi(d_+)-Ke^{-rT}\Phi(d_-)$ 에서 $\Phi(d_+)$ 과 $\Phi(d_-)$ 는 같은 사건 "만기 주가가 행사가보다 크다" 의 두 측도 아래 확률이다.

# 직관

이자가 없고 변동성이 20 퍼센트이며 주가와 행사가가 $100$ 인 1 년 만기 콜을 본다. 만기 주가 $S_1$ 이 행사가를 넘는 사건의 지시함수로 보수를 둘로 나눈다.

$$
(S_1-100)^+=S_1\mathbf 1\lbrace S_1\gt 100\rbrace-100\cdot\mathbf 1\lbrace S_1\gt 100\rbrace
$$

뒤의 항은 현금 $100$ 을 받을지가 사건 하나로 정해지는 계약이다. 위험 중립 확률로 그 사건의 확률은 $\Phi(d_-)=\Phi(-0.1)\approx 0.460$ 이고 가격은 $46.02$ 다.

앞의 항은 주식 한 주를 받을지가 같은 사건으로 정해지는 계약이다. 가격을 현금 대신 주식 몇 주분으로 재면 이 계약의 가치는 "1 주를 받을 확률" 주다. 다만 이 확률은 주식을 단위로 쓰는 측도에서 잰 것이어야 한다.

주식을 단위로 쓰는 측도에서는 주가가 높은 경로일수록 무게가 커져, 주가의 표류가 $\sigma^2$ 만큼 커진다. 그 측도에서 사건의 확률은 $\Phi(d_+)=\Phi(0.1)\approx 0.540$ 이다. 가격은 주식 $0.540$ 주, 곧 $53.98$ 이다. 콜의 가격은 $53.98-46.02=7.97$ 이다.

# 정의

## 기준 자산과 측도

값이 늘 양수인 거래 자산 $N_t$ 를 **기준 자산(numeraire)** 이라 한다. 모든 거래 자산의 가격 $V_t$ 에 대해 $V_t/N_t$ 가 [Martingale](martingales.md) 이 되는 측도 $Q^N$ 을 기준 자산 $N$ 에 맞는 측도라 하고, 그 기댓값을 $\mathbb E^N$ 로 쓴다. $V_t/N_t$ 는 자산의 가격을 기준 자산 몇 개분으로 잰 것이다. Martingale 이므로 오늘 값과 만기 값의 기댓값이 같고, 만기 보수 $V_T$ 의 오늘 가격은 다음과 같다.

$$
V_0=N_0\thinspace\mathbb E^N\Bigl\lbrack\frac{V_T}{N_T}\Bigr\rbrack
$$

은행 계좌 $B_t=e^{rt}$ 에 맞는 측도가 위험 중립 측도다. 이때 위 식은 $V_0=\mathbb E\lbrack e^{-rT}V_T\rbrack$ 가 된다. 직관 절에서 주식을 기준 자산으로 삼은 측도가 $Q^S$ 이고, 앞의 항은 $V_T/S_T=\mathbf 1\lbrace S_T\gt K\rbrace$ 이어서 가격이 $S_0Q^S(S_T\gt K)$ 다.

# 성질

## 기준 자산 변경 정리

두 기준 자산 $N$, $M$ 에 맞는 측도 사이의 밀도는 다음과 같다.[^1]

$$
\frac{dQ^M}{dQ^N}=\frac{M_T/M_0}{N_T/N_0}
$$

증명의 요지. 같은 보수 $V_T$ 의 가격을 두 측도로 쓰면 값이 같아야 한다.

$$
N_0\thinspace\mathbb E^N\Bigl\lbrack\frac{V_T}{N_T}\Bigr\rbrack=M_0\thinspace\mathbb E^M\Bigl\lbrack\frac{V_T}{M_T}\Bigr\rbrack
$$

사건 $A$ 에서만 $M_T$ 를 주는 보수 $V_T=M_T\mathbf 1_A$ 를 넣으면 오른쪽이 $M_0Q^M(A)$ 다. 양변을 $M_0$ 로 나누면 $Q^M(A)$ 가 위 밀도의 $Q^N$ 기댓값으로 나온다. [측도변환](change-of-measure.md)의 Radon–Nikodym 도함수가 이것이다.

## 표류의 변화

위험 중립 측도 아래 주가가 $dS_t=rS_t\thinspace dt+\sigma S_t\thinspace dW_t$ 를 따르면, 은행 계좌에서 주식으로 기준 자산을 바꾸는 밀도는 위 정리에서 다음과 같다.

$$
\frac{dQ^S}{dQ}=\frac{S_T/S_0}{e^{rT}}=e^{\sigma W_T-\sigma^2T/2}
$$

[Girsanov 정리](girsanov.md)로 $Q^S$ 아래에서는 $W_t-\sigma t$ 가 [Brown 운동](brownian-motion.md)이다. 그래서 $dW_t$ 자리에 그 Brown 운동의 증분과 $\sigma\thinspace dt$ 를 더한 것을 넣어야 하고, 주가의 표류가 $r+\sigma^2$ 이 된다. 이 표류로 $Q^S(S_T\gt K)$ 를 계산하면 $\log S_T$ 의 평균이 $\sigma^2T$ 만큼 커진 정규분포이므로 $\Phi(d_+)$ 이다.

## 쓰이는 기준 자산

계산을 단순하게 하는 기준 자산은 보수에 따라 다르다.

| 기준 자산 | 측도 | Martingale 이 되는 것 |
| --- | --- | --- |
| 은행 계좌 | 위험 중립 측도 | 할인한 자산 가격 |
| 만기 $T$ 할인채 | $T$ 선도 측도 | 만기 $T$ 선도가격 |
| 연금 | 스왑 측도 | 스왑 금리 |
| 다른 주식 | 그 주식의 측도 | 두 주가의 비 |

# 활용

- 금리 옵션. 만기 $T$ 의 할인채를 기준 자산으로 삼으면 금리가 무작위여도 [Black 공식](black-formula.md)이 그대로 쓰이고, 기간마다 다른 할인채를 쓰면 [LIBOR 시장 모형](libor-market-model.md)(London interbank offered rate)의 표류가 나온다.
- 교환 옵션. 내주는 자산을 기준 자산으로 삼으면 행사가가 $1$ 로 고정되어 [Margrabe 공식](margrabe-formula.md)이 나온다.
- 외환 옵션. 외국 통화를 단위로 재는 측도로 옮기면 [Garman–Kohlhagen 모형](garman-kohlhagen-model.md)의 국내와 외국 가격의 대칭이 나온다.
- 모의 계산. 보수와 함께 움직이는 기준 자산을 골라 $V_T/N_T$ 의 분산을 줄인다.

[^1]: Hélyette Geman, Nicole El Karoui, and Jean-Charles Rochet, "Changes of numéraire, changes of probability measure and option pricing", *Journal of Applied Probability* 32 (1995), 443–458.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #measure_theory
