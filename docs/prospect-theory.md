# 전망 이론

# 개요

**전망 이론(prospect theory)** 은 사람이 위험한 선택을 할 때 최종 재산이 아니라 기준점에서의 이득과 손실을 보고, 손실을 같은 크기의 이득보다 크게 느끼며, 작은 확률을 실제보다 크게 친다는 관찰을 식으로 적은 모형이다. 동전을 던져 앞면이면 $110$ 을 따고 뒷면이면 $100$ 을 잃는 내기는 금액의 기댓값이 양수인데도 대부분의 사람이 거절한다. 전망 이론은 이득과 손실을 다른 함수로 재고 확률에 가중치를 씌워 이런 선택을 계산한다.

# 직관

[기대효용](expected-utility.md)으로 위의 거절을 설명하려면 효용함수가 $100$ 원 단위에서 크게 휘어야 한다. Rabin 은 어떤 재산에서든 이 내기를 거절하는 오목한 효용함수라면, $1000$ 을 잃거나 아무리 큰 금액을 따는 반반의 내기도 거절해야 한다는 것을 보였다[^3]. 그런 사람은 없으므로, 작은 내기의 거절은 재산의 효용으로 설명되지 않는다.

내기를 재산의 변화로만 보고 잃는 것을 따는 것의 두 배로 느낀다고 하자. 내기의 값은 $\tfrac12\cdot 110-2\cdot\tfrac12\cdot 100=-45$ 로 음수이므로 거절한다. 이 계산은 판돈을 열 배로 키워도 그대로 거절을 주고, 따는 금액이 잃는 금액의 두 배를 넘으면 받아들인다. 기준점에서 꺾이는 가치함수가 이 비대칭을 적는다.

# 정의

## 가치함수

기준점에서의 변화 $x$ 에 수를 주는 함수 $v$ 가 다음을 만족하면 **가치함수(value function)** 라 한다.

- $v(0)=0$ 이고 $v$ 는 증가한다.
- 이득 $x\gt 0$ 에서 오목하고 손실 $x\lt 0$ 에서 볼록하다.
- **손실 회피(loss aversion)**. $x\gt 0$ 이면 $-v(-x)\gt v(x)$ 다.

Tversky 와 Kahneman 이 실험에서 추정한 꼴은 다음과 같다[^2].

$$
v(x)=\begin{cases}x^{0.88} & x\ge 0\cr -2.25(-x)^{0.88} & x\lt 0\end{cases}
$$

$2.25$ 를 손실 회피 계수라 한다.

## 확률 가중 함수

증가함수 $w:\lbrack 0,1\rbrack\to\lbrack 0,1\rbrack$ 이 $w(0)=0$, $w(1)=1$ 이고 작은 $p$ 에서 $w(p)\gt p$, 큰 $p$ 에서 $w(p)\lt p$ 이면 **확률 가중 함수(probability weighting function)** 라 한다. 이득에 대해 추정한 꼴은 $\gamma=0.61$ 인 다음 함수다[^2].

$$
w(p)=\frac{p^\gamma}{\left(p^\gamma+(1-p)^\gamma\right)^{1/\gamma}}
$$

$w(0.01)\approx 0.055$, $w(0.99)\approx 0.91$ 이다.

## 누적 전망 이론의 값

이득 $0\lt x_1\lt\cdots\lt x_n$ 이 확률 $p_1,\dots,p_n$ 으로 나오는 복권의 값은 다음과 같다. 손실은 작은 쪽부터 같은 식으로 더한다.

$$
V=\sum_{i=1}^n\left(w\left(\textstyle\sum_{k\ge i}p_k\right)-w\left(\textstyle\sum_{k\gt i}p_k\right)\right)v(x_i)
$$

결과마다의 확률이 아니라 그 결과 이상을 얻을 확률에 $w$ 를 씌운다. 이 방식을 **누적 전망 이론(cumulative prospect theory)** 이라 한다[^2]. Kahneman 과 Tversky 의 1979 년 원래 판은 결과마다의 확률에 $w$ 를 씌웠다[^1].

# 성질

## 1차 확률 지배의 보존

정리. 누적 전망 이론의 값은 1차 [확률 지배](stochastic-dominance.md)를 보존한다. $X$ 가 $Y$ 를 1차 확률 지배하면 $V(X)\ge V(Y)$ 다.

$V$ 는 각 수준 이상을 얻을 확률에 $w$ 를 씌운 값들로 $v$ 를 적분한 것이고, $w$ 와 $v$ 가 증가하므로 그 확률이 커지면 $V$ 도 커진다. 결과마다의 확률에 $w$ 를 씌우는 원래 판은 작은 확률의 결과를 쪼개면 값이 늘어 이 성질을 어긴다.

## 네 갈래의 위험 태도

가치함수의 꺾임과 확률 가중이 겹쳐 다음 네 가지 태도가 나온다.

| 확률 | 이득 | 손실 |
| ---- | ---- | ---- |
| 큼   | 위험 회피: 확실한 금액을 고른다 | 위험 추구: 큰 손실의 가능성을 감수한다 |
| 작음 | 위험 추구: 복권을 산다 | 위험 회피: 보험에 든다 |

이득의 오목성과 손실의 볼록성이 큰 확률에서의 태도를 정하고, 작은 확률을 크게 치는 $w$ 가 작은 확률에서 그 태도를 뒤집는다.

## Allais 역설의 설명

기대효용 문서의 Allais 역설에서, 확실한 $1$ 을 확률 $0.99$ 로 바꾸면 $w(0.99)\approx 0.91$ 이므로 값이 크게 준다. 확률 $0.11$ 을 $0.10$ 으로 바꿀 때 $w$ 의 차는 그보다 작다. 그래서 A 를 B 보다, D 를 C 보다 좋아하는 선택이 같은 $v$ 와 $w$ 로 나온다. 확실성에서 멀어지는 데 드는 비용이 큰 이 현상을 확실성 효과(certainty effect)라 한다.

# 활용

- 금융. 수익이 난 주식은 일찍 팔고 손실이 난 주식은 오래 쥐는 처분 효과(disposition effect)를 기준점과 손실 영역의 볼록성으로 설명한다. 주식 수익률이 채권보다 큰 폭을 손실 회피와 잦은 평가로 설명하는 모형도 있다.
- 보험과 복권. 작은 확률을 크게 치는 $w$ 로 같은 사람이 보험에 들면서 복권도 사는 행동을 설명한다.
- 협상과 계약. 기준점을 무엇으로 잡는지가 선택을 바꾸므로, 같은 조건을 이득으로 제시할지 손실로 제시할지가 결과를 바꾼다.

[^1]: D. Kahneman, A. Tversky, "Prospect theory: an analysis of decision under risk", Econometrica 47 (1979), 263–291, https://doi.org/10.2307/1914185
[^2]: A. Tversky, D. Kahneman, "Advances in prospect theory: cumulative representation of uncertainty", Journal of Risk and Uncertainty 5 (1992), 297–323, https://doi.org/10.1007/BF00122574
[^3]: M. Rabin, "Risk aversion and expected-utility theory: a calibration theorem", Econometrica 68 (2000), 1281–1292, https://doi.org/10.1111/1468-0262.00158

# 연관 문서

## 선수지식

- [기대효용](expected-utility.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability
