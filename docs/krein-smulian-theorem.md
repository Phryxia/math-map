# Krein–Šmulian 정리

# 개요

**Krein–Šmulian 정리(Krein–Šmulian theorem)** 는 [Banach 공간](banach-spaces.md)의 쌍대 공간에서 볼록집합이 약 $\ast$ 위상으로 닫혀 있는지를, 그 집합을 반지름이 유한한 공들로 잘라 본 조각들만으로 판정하는 정리다. 약 $\ast$ 위상은 거리로 주어지지 않아 열이 아니라 그물로 닫힘을 확인해야 하는데, 이 정리는 그 확인을 유계인 부분으로 줄인다.

유계인 부분에서는 [Banach–Alaoglu 정리](banach-alaoglu.md)의 콤팩트성을 쓸 수 있고, 원래 공간이 분리 가능하면 열만 보아도 된다.

# 직관

$c_0$ 를 $0$ 으로 가는 실수열의 공간이라 하면 쌍대는 $\ell^1$ 이다. $a$ 의 성분을 모두 더하는 사상은 노름에 대해 연속이므로, 성분의 합이 $0$ 인 $a$ 전체가 이루는 $\ell^1$ 의 부분공간 $H$ 는 노름으로 닫혀 있다.

$H$ 의 원소 $e_1-e_n$ 은 노름이 $2$ 이고, $c_0$ 의 원소 $x$ 와 이루는 짝은 $x_1-x_n$ 이며 $x_n\to 0$ 이므로 $x_1$ 로 간다. 그래서 $e_1-e_n$ 은 약 $\ast$ 위상으로 $e_1$ 에 수렴하는데 $e_1\notin H$ 다. $H$ 는 약 $\ast$ 닫혀 있지 않고, 이것은 반지름 $2$ 인 공 안의 유계 열로 이미 드러난다. Krein–Šmulian 정리에 따르면 볼록집합에서는 닫혀 있지 않다는 것이 언제나 이렇게 유계인 부분에서 드러난다.

# 정의

$X$ 는 Banach 공간이고 $X^\ast$ 는 [쌍대 공간](dual-space.md)이다. $X^\ast$ 의 약 $\ast$ 위상은 모든 $x\in X$ 에서 $f\mapsto f(x)$ 가 연속이 되는 가장 거친 위상이다. $rB_{X^\ast}=\lbrace f:\Vert f\Vert\le r\rbrace$ 이다.

# 성질

## Krein–Šmulian 정리

Krein 과 Šmulian 의 정리에 따르면, 볼록집합 $C\subseteq X^\ast$ 가 약 $\ast$ 닫혀 있을 필요충분조건은 모든 $r\gt 0$ 에서 $C\cap rB_{X^\ast}$ 가 약 $\ast$ 닫혀 있는 것이다[^1].

한 방향은 $rB_{X^\ast}$ 가 약 $\ast$ 닫혀 있으므로 바로 나온다. 다른 방향의 증명은 $C$ 밖의 점 $f_0$ 를 가르는 $x\in X$ 를 찾는 것이다. 반지름을 $1,2,3,\dots$ 으로 늘려 가며 유한 집합 $F_1,F_2,\dots\subseteq X$ 를 고르고, 이들의 합집합이 $0$ 으로 가는 열이 되게 하여 $C$ 의 각 원소가 그 열과 이루는 짝 가운데 하나가 $1$ 이상이 되게 한다. 그 열 $(x_n)$ 이 정하는 사상 $f\mapsto(f(x_n))$ 은 $X^\ast$ 를 $c_0$ 안으로 보내고, 이 사상과 Hahn–Banach 분리로 원하는 $x$ 가 나온다[^2].

## 부분공간과 사상

$X^\ast$ 의 부분공간이 약 $\ast$ 닫혀 있을 필요충분조건은 그 부분공간과 단위구의 교집합이 약 $\ast$ 닫혀 있는 것이다. $X^\ast$ 위의 선형범함수가 약 $\ast$ 연속일 필요충분조건은 단위구 위에서 약 $\ast$ 연속인 것이고, 그런 범함수는 $X$ 의 원소로 주어진다. 이것을 Banach–Dieudonné 정리(Banach–Dieudonné theorem)라 한다.

## 분리 가능한 공간

$X$ 가 분리 가능하면 $X^\ast$ 의 유계 집합 위에서 약 $\ast$ 위상은 거리로 주어진다. 그래서 볼록집합 $C\subseteq X^\ast$ 가 약 $\ast$ 닫혀 있을 필요충분조건은, $C$ 의 원소로 된 약 $\ast$ 수렴 열의 극한이 언제나 $C$ 에 드는 것이다. 직관 절의 $H$ 는 이 판정에서 걸린다.

# 활용

- 쌍대성 논법. 작용소 $T:X\to Y$ 의 수반 $T^\ast$ 의 치역이 약 $\ast$ 닫혀 있는지를 단위구 안에서 확인해, [닫힌 치역 정리](closed-range-theorem.md)를 증명한다.
- 약콤팩트성. Krein–Šmulian 의 다른 정리는 Banach 공간의 약콤팩트 집합의 닫힌 볼록껍질이 다시 약콤팩트라는 것이다[^1]. [반사 공간](reflexive-spaces.md)과 약콤팩트 작용소의 이론에서 쓴다.
- 측도와 확률. 연속함수 공간의 쌍대인 측도 공간에서 확률측도의 볼록 모임이 약 $\ast$ 닫혀 있는지를 열로 판정할 때 쓴다.

[^1]: M. Krein, V. Šmulian, "On regularly convex sets in the space conjugate to a Banach space", Annals of Mathematics 41 (1940), 556–583.

[^2]: N. Dunford, J. T. Schwartz, *Linear Operators, Part I*, Interscience (1958), V.5 절.

# 연관 문서

## 선수지식

- [Banach–Alaoglu 정리](banach-alaoglu.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #topology
