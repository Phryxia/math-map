# Erdős–Sierpiński 쌍대성

# 개요

**Erdős–Sierpiński 쌍대성(Erdős–Sierpiński duality)** 은 [실수](real-numbers.md)의 집합이 작다는 두 기준, 곧 Lebesgue [측도](measure.md)로 잰 작음과 위상으로 잰 작음(제1범주)을 서로 맞바꿀 수 있다는 정리다. 유리수 전체는 두 기준 모두에서 작지만, 측도가 $0$ 이면서 제1범주가 아닌 집합도 있고 그 반대인 집합도 있다. 이 정리는 [연속체 가설](continuum-hypothesis.md) 아래에서 한 기준의 작은 집합을 다른 기준의 작은 집합으로 정확히 옮기는 일대일 대응을 만들어, 한 기준으로 증명한 진술을 다른 기준의 진술로 옮긴다.

# 직관

실직선의 부분집합 가운데 크기가 없다고 할 만한 것이 두 갈래다. 길이의 합을 얼마든지 작게 하여 덮을 수 있는 영집합(null set)이 하나이고, 조밀한 곳 없는 집합(nowhere dense set)을 셀 수 있는 개수만큼 모은 제1범주 집합(set of first category)이 다른 하나다. 제1범주 집합은 [Baire 범주 정리](baire-category.md)에서 정의한다. 두 갈래를 두고 물을 수 있는 것이 같은 모양이므로 답도 같은지 본다.

[측도-범주 분해](measure-category-decomposition.md)가 실직선을 영집합 $A$ 와 제1범주 집합 $B$ 로 가른다. $A$ 가 제1범주이면 $\mathbb R=A\cup B$ 가 제1범주가 되어 Baire 범주 정리에 어긋나므로 $A$ 는 제1범주가 아니고, 같은 논리로 $B$ 는 영집합이 아니다. 어느 족도 다른 족을 포함하지 않으므로 둘을 맞바꾸는 사상을 물을 수 있다.

# 정의

## 두 아이디얼

Lebesgue 측도가 $0$ 인 집합의 족을 $\mathcal N$, 조밀한 곳 없는 집합을 셀 수 있는 개수만큼 합친 집합, 곧 제1범주 집합의 족을 $\mathcal M$ 이라 한다. 둘 다 부분집합과 가산 합집합에 닫힌 σ 아이디얼이고 실직선 자신을 담지 않는다.

유리수 전체와 [Cantor 집합](cantor-set.md)은 $\mathcal N$ 과 $\mathcal M$ 에 모두 든다. $\lbrack 0,1\rbrack$ 에서 가운데 구간을 차례로 빼되 뺀 길이의 합이 $1/2$ 이 되게 만든 Smith–Volterra–Cantor 집합(Smith–Volterra–Cantor set)은 조밀한 곳이 없으므로 $\mathcal M$ 에 들지만, 길이가 $1/2$ 이므로 $\mathcal N$ 에 들지 않는다.

## 쌍대 사상

전단사 $f:\mathbb R\to\mathbb R$ 이 **쌍대 사상(duality map)** 이라 함은 모든 $A\subseteq\mathbb R$ 에 대해 $A\in\mathcal N$ 과 $f(A)\in\mathcal M$ 이 동치이고 $A\in\mathcal M$ 과 $f(A)\in\mathcal N$ 이 동치인 것이다.

측도-범주 분해 $\mathbb R=A\sqcup B$ 에서 $A\in\mathcal N$, $B\in\mathcal M$ 이다. 쌍대 사상 $f$ 가 있으면 $f(A)$ 는 제1범주 집합이고 $f(B)$ 는 영집합이므로, $f$ 는 이 분해를 두 조각의 역할이 바뀐 분해 $\mathbb R=f(A)\sqcup f(B)$ 로 보낸다.

# 성질

## 쌍대성 정리

Sierpiński–Erdős 쌍대성 정리(Sierpiński–Erdős duality theorem)는 다음이다. 연속체 가설 아래에서 $f=f^{-1}$ 인 쌍대 사상 $f$ 가 존재한다[^1][^2]. $f=f^{-1}$ 이면 정의의 두 번째 동치는 첫 번째 동치를 $f(A)$ 에 쓴 것과 같다.

증명은 다음 흐름이다. 모든 영집합은 영 $G_\delta$ 집합에, 모든 제1범주 집합은 제1범주 $F_\sigma$ 집합에 담기고, 연속체 가설 아래에서 그런 집합은 각각 $\aleph_1$ 개다. 그래서 두 아이디얼의 기저(basis), 곧 모든 원소를 담는 원소가 있는 부분족을 길이 $\omega\_1$ 인 증가열로 놓을 수 있다. [서수](ordinals.md)에 대한 초한귀납으로 이 열들을 고르고, 차이가 크기 $\aleph\_1$ 인 조각으로 실직선을 두 번 가른 뒤, 조각끼리 전단사로 잇는다. 세부는 [^1] 에 있다.

## 쌍대성 원리

쌍대성 원리(duality principle)는 다음 따름정리다. $\mathcal N$, $\mathcal M$ 과 순수 집합론의 개념만으로 쓴 진술 $P$ 가 연속체 가설 아래에서 참이면, 두 족을 맞바꾼 진술도 연속체 가설 아래에서 참이다.

$f$ 는 구조 $(\mathbb R,\mathcal N,\mathcal M)$ 을 $(\mathbb R,\mathcal M,\mathcal N)$ 으로 보내는 전단사이므로 그런 진술의 참거짓을 보존한다. $f$ 는 덧셈이나 위상을 보존하지 않으므로 평행이동이나 열린집합이 든 진술은 이렇게 옮겨지지 않는다.

## 쌍대가 아닌 부등식

[기수 불변량](cardinal-characteristics.md)의 Cichoń 도표(Cichoń's diagram)의 부등식 가운데 $\mathrm{add}(\mathcal N)\le\mathrm{add}(\mathcal M)$ 과 $\mathrm{cof}(\mathcal M)\le\mathrm{cof}(\mathcal N)$ 은 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)에서 증명되지만, 맞바꾼 진술은 ZFC 에서 증명되지 않는다. 도표와 두 등식이 ZFC 에서 증명되는 관계의 전부이기 때문이다[^2]. 예를 들어 $\mathfrak b\le\mathrm{non}(\mathcal M)$ 과 $\mathrm{cov}(\mathcal M)\le\mathfrak d$ 도 맞바꾸면 증명되지 않는다. 쌍대성 원리가 연속체 가설을 가정하므로 충돌은 없다. 연속체 가설 아래에서는 여덟 불변량이 모두 $\aleph\_1$ 이고 부등식이 등식이 된다.

## Luzin 집합과 Sierpiński 집합

크기가 비가산이고 모든 제1범주 집합과의 교집합이 가산인 집합이 Luzin 집합(Luzin set)이고, 모든 영집합과의 교집합이 가산인 집합이 Sierpiński 집합(Sierpiński set)이다. 연속체 가설 아래에서 둘 다 존재하고 쌍대 사상이 한쪽을 다른 쪽으로 보낸다. 자세한 것은 [Luzin 집합과 Sierpiński 집합](luzin-sierpinski-sets.md)에 있다.

# 활용

- 측도에서 증명한 명제를 Baire 범주 쪽으로 옮긴다. 옮긴 진술이 연속체 가설에 기대는지 원래 증명이 ZFC 에서 되는지 구별해야 한다.
- 기수 불변량의 도표에서 $\mathcal N$ 쪽과 $\mathcal M$ 쪽이 맞바뀌지 않는 자리들이 ZFC 에서는 두 아이디얼이 대칭이 아님을 보여 주고, 그 비대칭은 연속체 가설 아래에서 사라진다[^2].
- 예를 옮긴다. 쌍대 사상은 Luzin 집합을 Sierpiński 집합으로 보낸다.

[^1]: John C. Oxtoby, *Measure and Category*, Springer Graduate Texts in Mathematics 2 (1980), 19장 The Sierpinski–Erdös Duality Theorem 과 20장 Examples of Duality, https://link.springer.com/chapter/10.1007/978-1-4684-9339-9_19
[^2]: M. Goldstern, J. Kellner, S. Shelah, "Cichoń's maximum", arXiv:1708.03691, 서론.

# 연관 문서

## 선수지식

- [기수 불변량](cardinal-characteristics.md)
- [측도-범주 분해](measure-category-decomposition.md)

## 더 알아보기

- [Luzin 집합과 Sierpiński 집합](luzin-sierpinski-sets.md)

#set_theory #measure_theory #logic
