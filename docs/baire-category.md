# Baire 범주 정리

# 개요

**Baire 범주 정리(Baire category theorem)** 는 완비 거리공간을 내부가 없는 닫힌집합 셀 수 있는 개로는 덮을 수 없다는 정리다. 구간 $\lbrack 0,1\rbrack$ 위의 [연속함수](continuity.md) 가운데 어느 점에서도 [미분](derivative.md)되지 않는 것이 있는가. 그런 함수를 식으로 적으려면 무한급수의 항을 세심하게 맞춰야 한다. Baire 범주 정리를 쓰면, 어느 한 점에서라도 미분되는 연속함수 전체가 내부가 없는 닫힌집합 셀 수 있는 개로 덮인다는 것만 보여도 덮이지 않고 남는 함수가 존재한다.

# 직관

연속이면서 어느 점에서도 미분 가능하지 않은 함수가 있는가. 그런 함수의 식을 쓰는 대신 비슷한 꼴의 계산을 [실수](real-numbers.md)에서 먼저 해 본다. $\lbrack 0,1\rbrack$ 의 실수를 $r_1, r_2, r_3, \dots$ 으로 줄 세웠다고 하고, 길이가 양수인 닫힌 구간 $I_1 \subseteq \lbrack 0,1\rbrack$ 을 $r_1$ 이 들어가지 않게 잡은 뒤 $I_1$ 안에서 $r_2$ 를 피한 닫힌 구간 $I_2 \subseteq I_1$ 을 잡는다. 매번 길이를 절반 이하로 줄이면서 이것을 계속한다.

구간이 줄어들며 겹쳐 있으므로 왼쪽 끝점들이 [Cauchy 수열](completeness.md)을 이루고 완비성으로 극한 $x$ 가 있는데, $x$ 는 모든 $I_n$ 에 들어가고 각 $I_n$ 이 $r_n$ 을 피했으므로 어느 $r_n$ 과도 다르다. 이 계산에서 쓴 것은 아무 구간 안에서도 $r_n$ 을 피한 더 작은 구간을 잡을 수 있다는 것뿐이고, 점 하나 대신 폐포에 내부가 없는 집합 $F_n$ 을 놓아도 같은 계산이 돌아간다. 미분 가능한 점을 하나라도 갖는 연속함수들은 이런 집합 셀 수 있는 개 안에 들어간다. $\lbrack 0,1\rbrack$ 위 연속함수 전체는 상한 거리로 완비이므로 그 함수들로 다 덮이지 않고, 남은 함수는 어느 점에서도 미분 가능하지 않다.

# 정의

## 성긴 집합과 제1범주

위상공간 $X$ 의 부분집합 $A$ 에 대해 $\overline A$ 의 내부가 공집합이면 $A$ 를 **성긴 집합(nowhere dense set)** 이라 한다. 성긴 집합 셀 수 있는 개의 합집합을 **제1범주 집합(set of first category, meagre set)** 이라 하고, 제1범주가 아닌 집합을 **제2범주 집합(set of second category)** 이라 한다.

$\mathbb R$ 에서 한 점, 유한집합, [Cantor 집합](cantor-set.md)은 성긴 집합이다. 유리수 집합 $\mathbb Q$ 는 성기지 않지만 한 점 집합을 셀 수 있는 개 모은 합집합이므로 제1범주다.

## Baire 공간

위상공간 $X$ 가 **Baire 공간(Baire space)** 이라는 것은 조밀한 열린집합 $U_1, U_2, \dots$ 에 대해 항상 다음이 성립한다는 뜻이다.

$$
\overline{\bigcap_{n=1}^{\infty} U_n} = X
$$

$\mathbb Q$ 를 $q_1,q_2,\dots$ 로 줄 세우고 $U_n=\mathbb Q\setminus\lbrace q_n\rbrace$ 로 두면 각 $U_n$ 은 $\mathbb Q$ 안에서 조밀한 열린집합이지만 교집합이 공집합이다. 그래서 $\mathbb Q$ 는 Baire 공간이 아니다.

# 성질

## 제1범주 집합에 의한 판정

$A$ 가 성긴 것과 $X \setminus \overline A$ 가 조밀한 열린집합인 것이 같으므로, $X$ 가 Baire 공간인 것은 $X$ 의 제1범주 부분집합이 내부를 갖지 않는 것과 같다.

## Baire 범주 정리

완비 거리공간은 Baire 공간이다[^1].

$U_1, U_2, \dots$ 가 조밀한 열린집합이고 $B_0$ 이 아무 열린 공이라 하자. $U_1$ 이 조밀하고 열려 있으므로 $\overline{B_1} \subseteq B_0 \cap U_1$ 이고 반지름이 $1$ 이하인 열린 공 $B_1$ 이 있다. 같은 방식으로 $\overline{B_{n}} \subseteq B_{n-1} \cap U_n$ 이고 반지름이 $1/n$ 이하인 $B_n$ 을 잡는다. 중심들은 Cauchy 수열이고 극한 $x$ 는 모든 $\overline{B_n}$ 에 들어가므로 $x \in B_0 \cap \bigcap_n U_n$ 이다. $B_0$ 이 임의였으므로 교집합이 조밀하다.

국소 콤팩트 Hausdorff 공간(locally compact Hausdorff space)도 Baire 공간이다.

증명은 같은 구성에서 반지름이 줄어드는 공 대신 폐포가 콤팩트인 근방들의 축소열을 쓰고, 극한점 대신 콤팩트 집합의 유한 교집합 성질을 쓰는 것이다. 완비성과 국소 [콤팩트성](compactness.md)은 서로를 함의하지 않으므로 두 정리 가운데 어느 하나가 다른 하나를 포함하지 않는다.

## 완비 거리화 가능성

$\mathbb Q$ 의 위상을 주는 완비 거리는 없다.

정의 절에서 본 것처럼 $\mathbb Q$ 는 Baire 공간이 아니므로 어떤 완비 거리공간과도 위상동형이 아니다.

## 균등유계성 원리

[Banach 공간](banach-spaces.md) 위의 유계 선형작용소들이 각 점에서 유계이면 작용소 노름도 균등하게 유계다. 이것이 [균등유계성 원리](uniform-boundedness.md)이고, 점마다 유계인 값의 크기로 닫힌 집합 $E_n$ 을 만들어 이 정리를 적용한다. 같은 논법으로 [열린 사상 정리](open-mapping-theorem.md)와 닫힌 그래프 정리(closed graph theorem)가 나온다.

## 미분 불가능한 연속함수

상한 거리를 준 $C(\lbrack 0,1\rbrack)$ 에서, 어느 점에서도 미분 가능하지 않은 함수 전체는 제1범주 집합의 여집합이다.

$E_n$ 을 $\vert f(t)-f(s)\vert \le n\vert t-s\vert$ 가 모든 $s$ 에 대해 성립하는 $t$ 가 하나라도 있는 $f$ 들의 모임으로 놓는다. 각 $E_n$ 은 닫혀 있고, 조각마다 기울기가 $n$ 보다 가파른 톱니함수를 더하면 $E_n$ 밖의 함수를 얼마든지 가까이 만들 수 있으므로 $E_n$ 은 내부를 갖지 않는다. 한 점에서 미분 가능한 함수는 그 점 근방에서 기울기가 유계이므로 어떤 $E_n$ 에 들어간다. $C(\lbrack 0,1\rbrack)$ 이 완비이므로 $\bigcup_n E_n$ 은 전체가 아니다.

# 활용

- 함수해석의 세 기본정리가 이 정리를 쓴다. Banach 공간의 균등유계성 원리, 열린 사상 정리, 닫힌 그래프 정리가 그 셋이다.
- 존재 증명의 표준 방법을 준다. 어느 점에서도 미분 가능하지 않은 연속함수, 어떤 점에서도 [Fourier 급수](fourier-series.md)가 수렴하지 않는 연속함수, 모든 유리점에서 발산하는 [멱급수](power-series.md)가 이 방법으로 나온다.
- 집합이 작다는 것의 두 번째 기준을 준다. Lebesgue [측도](measure.md) $0$ 인 집합과 제1범주 집합은 둘 다 작은 집합이지만 서로를 함의하지 않는다. $\mathbb R$ 는 측도 $0$ 인 집합과 제1범주 집합의 합집합으로 쪼개진다.
- [Martin 의 공리](martins-axiom.md)는 이 정리의 셀 수 있는 개를 연속체 미만의 개수로 올린 주장이다. 그 주장은 ZFC(Zermelo–Fraenkel with choice)에서 증명되지 않는다.

[^1]: René Baire, *Sur les fonctions de variables réelles*, Annali di Matematica Pura ed Applicata 3 (1899), 1–123. 제1범주와 제2범주의 구분과 완비 공간에서의 정리가 이 논문에 있다.

# 연관 문서

## 선수지식

- [완비성](completeness.md)

## 더 알아보기

### 함수해석의 기본정리

- [균등유계성 원리](uniform-boundedness.md)
- [열린 사상 정리](open-mapping-theorem.md)

### 실직선의 작은 집합

- [Galvin–Mycielski–Solovay 정리](galvin-mycielski-solovay.md)
- [Martin 의 공리](martins-axiom.md)
- [Polish 공간](polish-spaces.md)
- [측도-범주 분해](measure-category-decomposition.md)
- [1-일반 수열](one-generic-sequences.md)

### 함수의 연속점

- [Baire 함수](baire-functions.md)

#analysis #topology #functional_analysis
