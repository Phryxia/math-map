# Dutch book 정리

# 개요

**Dutch book 정리(Dutch book theorem)** 는 사건마다 매긴 내기 값이 확률의 규칙을 어기면, 그 값으로 내기를 사고팔아 어떤 결과가 나와도 반드시 잃게 하는 내기 묶음이 있다는 정리다. 내일 비가 올 내기와 비가 오지 않을 내기를 둘 다 $0.6$ 으로 쳐 주는 사람에게 두 내기를 모두 팔면, 그 사람은 $1.2$ 를 내고 어느 쪽이 맞든 $1$ 만 받는다. 이 정리는 반드시 잃는 묶음이 없는 값 매김이 정확히 어떤 확률분포의 값이라는 것을 보여, 믿음의 정도를 확률로 적어야 하는 근거를 준다.

# 직관

어떤 사람이 사건 $E$ 가 일어나면 $1$ 을 주는 표에 값 $q(E)$ 를 매기고, 그 값에 표를 사기도 팔기도 한다. 비가 오는 사건과 오지 않는 사건에 각각 $0.6$ 을 매겼다. 상대가 두 표를 모두 팔면 이 사람은 $1.2$ 를 내고, 비가 오든 안 오든 두 표 가운데 하나만 맞아 $1$ 을 받는다. 반드시 $0.2$ 를 잃는다.

두 값의 합이 $0.8$ 이면 상대가 두 표를 모두 사 간다. 이 사람은 $0.8$ 을 받고 어느 쪽이든 $1$ 을 내주어 $0.2$ 를 잃는다. 합이 정확히 $1$ 이어야 이런 묶음이 없다.

같은 계산이 겹치지 않는 두 사건 $A,B$ 와 그 합사건에서도 된다. $q(A\cup B)$ 가 $q(A)+q(B)$ 보다 크면, 상대는 이 사람에게 합사건의 표를 팔고 $A$, $B$ 의 표를 사 간다. 받을 돈은 어느 상태에서나 서로 지워지고, 이 사람은 두 값의 차만큼 반드시 잃는다. 반드시 잃는 묶음이 없으려면 값이 [유한 확률 공간](probability.md)의 규칙을 다 만족해야 한다.

# 정의

## 값 매김과 내기 묶음

상태의 유한집합 $\Omega$ 와 사건 $E_1,\dots,E_m\subseteq\Omega$ 가 있다. 각 사건에 값 $q_j=q(E_j)\in\mathbb R$ 를 매긴 것을 **값 매김(price assignment)** 이라 한다. 실수 $s_1,\dots,s_m$ 을 **내기 묶음(book)** 이라 하고, $s_j\gt 0$ 은 값을 매긴 사람이 $E_j$ 의 표를 $s_j$ 장 사는 것, $s_j\lt 0$ 은 $\vert s_j\vert$ 장 파는 것이다. 상대는 각 $s_j$ 를 마음대로 고른다. 상태 $\omega$ 에서 값을 매긴 사람이 얻는 순이익은 다음이다.

$$
G_s(\omega)=\sum_{j=1}^ms_j\bigl(\mathbf 1_{E_j}(\omega)-q_j\bigr)
$$

## 정합성

모든 $\omega$ 에서 $G_s(\omega)\lt 0$ 인 내기 묶음 $s$ 를 **Dutch book** 이라 한다. Dutch book 이 없는 값 매김을 **정합적(coherent)** 이라 한다.

직관 절에서 $\Omega=\lbrace\text{비},\text{맑음}\rbrace$, $E_1=\lbrace\text{비}\rbrace$, $E_2=\lbrace\text{맑음}\rbrace$, $q_1=q_2=0.6$ 이다. $s=(1,1)$ 이면 두 상태 모두에서 $G_s=1-1.2=-0.2$ 이므로 Dutch book 이다.

# 성질

## 정합성과 확률분포

정리(de Finetti)[^1]. 값 매김 $q$ 가 정합적인 것과 $\Omega$ 위의 확률분포 $P$ 가 있어 모든 $j$ 에서 $P(E_j)=q_j$ 인 것은 동치다.

증명. $P$ 가 있으면 $G_s$ 의 $P$ 에 대한 기댓값은 $\sum_js_j(P(E_j)-q_j)=0$ 이므로 $G_s$ 가 모든 상태에서 음수일 수 없다.

거꾸로 $P$ 가 없다고 한다. 상태 $\omega$ 마다 벡터 $v_\omega=(\mathbf 1_{E_1}(\omega),\dots,\mathbf 1_{E_m}(\omega))$ 를 두면, $P$ 가 있다는 것은 $p_\omega\ge 0$ 이 있어 $\sum_\omega p_\omega v_\omega=q$ 이고 $\sum_\omega p_\omega=1$ 이라는 것이다. 이것이 성립하지 않으므로 [Farkas 보조정리](farkas-lemma.md)에서 $y\in\mathbb R^m$ 과 $t\in\mathbb R$ 가 있어 모든 $\omega$ 에서 $y\cdot v_\omega+t\ge 0$ 이고 $y\cdot q+t\lt 0$ 이다. 두 부등식을 빼면 $y\cdot(v_\omega-q)\gt 0$ 이고, $s=-y$ 로 두면 모든 $\omega$ 에서 $G_s(\omega)=s\cdot(v_\omega-q)\lt 0$ 이다.

사건들이 $\Omega$ 의 모든 부분집합이면 이 정리는 정합적인 값 매김이 곧 확률분포라는 것이다. 곧 $q(\Omega)=1$, $q\ge 0$ 이고 겹치지 않는 사건에서 $q$ 가 더해진다.

## 조건부 값

사건 $B$ 가 일어나지 않으면 무르는 표, 곧 $B$ 가 일어났을 때만 $A$ 에 대해 $1$ 을 주고 값 $q(A\mid B)$ 를 받는 표를 더한다. 이 표까지 포함해 정합적이려면 $q(A\cap B)=q(A\mid B)\thinspace q(B)$ 여야 한다[^1]. 조건부 확률의 정의가 같은 논법으로 나온다.

## 엄격한 정합성

모든 $\omega$ 에서 $G_s(\omega)\le 0$ 이고 어떤 $\omega$ 에서 $G_s(\omega)\lt 0$ 인 묶음도 없는 값 매김을 **엄격히 정합적(strictly coherent)** 이라 한다. 이것은 모든 상태에 양의 확률을 주는 $P$ 가 $q$ 를 주는 것과 동치다[^2]. 일어날 수 있는 사건 $E$ 에 값 $0$ 을 매기면, 이 사람이 $E$ 의 표를 한 장 팔았을 때 $E$ 가 일어나면 $1$ 을 잃고 일어나지 않으면 아무것도 얻지 않는다.

## 가산 가법성

$\Omega$ 가 무한집합이고 내기 묶음이 유한 개의 표만 쓰면, 정합성은 유한 가법성만 요구한다. 자연수 위에서 모든 한 점 집합에 $0$ 을, 전체에 $1$ 을 주는 유한 가법 확률은 정합적이지만 가산 가법적이지 않다. de Finetti 는 이 때문에 확률에 가산 가법성을 요구하지 않았다[^1].

# 활용

- [주관적 기대효용](subjective-expected-utility.md). Savage 정리가 선호에서 확률을 얻는다면, Dutch book 정리는 내기 값에서 확률을 얻는다. 두 논법 모두 믿음의 정도가 확률의 규칙을 따라야 한다는 Bayes 주의의 근거로 쓰인다.
- [자산 가격 결정의 기본 정리](fundamental-theorem-of-asset-pricing.md). 한 기간 시장에서 차익거래가 없다는 것과 가격이 어떤 위험중립 확률의 기댓값이라는 것의 동치는, 표를 자산으로 바꾼 같은 Farkas 논법이다.
- [적정 점수 규칙](proper-scoring-rules.md). de Finetti 는 내기 대신 Brier 점수로도 같은 결론을 냈다. 확률분포가 아닌 예보는 모든 상태에서 Brier 점수가 더 좋은 다른 예보가 있다.
- 마권의 배당. 경마장이 모든 말의 표에 매긴 값의 합은 $1$ 보다 크다. 손님 쪽에서는 Dutch book 을 만들 수 없고, 합이 $1$ 을 넘는 만큼이 경마장의 몫이다.

[^1]: B. de Finetti, "La prévision: ses lois logiques, ses sources subjectives", Annales de l'Institut Henri Poincaré 7 (1937), 1–68
[^2]: J. G. Kemeny, "Fair bets and inductive probabilities", The Journal of Symbolic Logic 20 (1955), 263–273, https://doi.org/10.2307/2268222

# 연관 문서

## 선수지식

- [유한 확률 공간](probability.md)

## 더 알아보기

- [시점 간 Dutch book 정리](diachronic-dutch-book.md)

#probability #optimization #statistics
