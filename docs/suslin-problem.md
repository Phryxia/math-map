# Suslin 문제

# 개요

**Suslin 문제(Suslin problem)** 는 실직선을 순서의 성질만으로 특징지을 때 조건 하나를 더 약한 조건으로 바꿔도 실직선만 나오는지 묻는 문제다. 실직선은 끝점이 없고 촘촘하며 빈틈이 없고 유리수처럼 셀 수 있는 촘촘한 부분집합을 갖는 유일한 순서인데, 마지막 조건을 서로 겹치지 않는 열린구간의 모임이 늘 셀 수 있다는 조건으로 바꾸면 실직선이 아닌 순서가 생기는지가 물음이다. 답은 집합론의 표준 공리계 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel set theory with the axiom of choice)로 정해지지 않고, 더하는 공리에 따라 반례가 있기도 하고 없기도 하다.

# 직관

실직선은 순서만으로 결정된다. 두 점 사이에 늘 다른 점이 있고, 끝점이 없고, 공집합이 아니고 위로 유계인 모든 부분집합이 상한(supremum)을 갖고, 셀 수 있는 부분집합이 모든 열린구간과 만나는 선형순서(linear order)는 실직선과 동형이다[^2]. 실직선에서는 유리수가 그 셀 수 있는 부분집합이다.

마지막 조건 대신 더 약한 조건을 놓는다. 실직선에서 서로 겹치지 않는 열린구간을 모으고 구간마다 그 안의 유리수를 하나씩 고르면 서로 다른 유리수가 나온다. 그래서 겹치지 않는 열린구간의 모임은 늘 셀 수 있다.

같은 논증으로 이 조건은 모든 열린구간과 만나는 셀 수 있는 부분집합이 있으면 언제나 따라 나온다. 그런 부분집합 없이 이 조건만 만족하는 선형순서가 있는지가 Suslin 문제다.

# 정의

## Suslin 직선

선형순서 $(L, \lt)$ 의 부분집합 $D$ 가 모든 공집합 아닌 열린구간과 만나면 $D$ 를 조밀 부분집합(dense subset)이라 한다. $L$ 의 두 점 사이에 늘 다른 점이 있으면 $L$ 이 조밀하다(dense)고 하고, 공집합이 아니고 위로 유계인 모든 부분집합이 상한을 가지면 순서 완비(order complete)라 한다[^3]. 공집합을 빼는 것은, 끝점이 없는 순서에서 공집합의 상한은 최소원이어야 하는데 최소원이 없기 때문이다.

선형순서 $(L, \lt)$ 가 **Suslin 직선(Suslin line)** 이라는 것은 다음을 모두 만족한다는 뜻이다.

- 조밀하고 끝점이 없으며 순서 완비다.
- 서로소인 공집합 아닌 열린구간의 모임이 항상 가산이다. 곧 가산 반사슬 조건(countable chain condition, ccc)을 만족한다.
- 가산인 조밀 부분집합이 없다.

실직선은 앞의 두 조건을 만족하지만 유리수가 가산 조밀 부분집합이므로 Suslin 직선이 아니다.

**Suslin 가설(Suslin hypothesis)** 은 Suslin 직선이 존재하지 않는다는 진술이다.

## Suslin 나무

나무(tree)는 각 원소 아래의 원소들이 정렬순서(well-order)를 이루는 [부분순서](partial-orders.md)이고, 나무의 원소를 마디(node)라 한다. 마디 아래의 원소들의 순서형(order type)을 그 마디의 높이(height)라 하고, 마디 높이들의 상한을 나무의 높이라 한다. 서로 비교 가능한 원소들의 모임을 사슬(chain), 서로 비교 불가능한 원소들의 모임을 반사슬(antichain)이라 한다.

$\omega_1$ 은 셀 수 없는 가장 작은 [서수](ordinals.md)다. 높이가 $\omega_1$ 인 나무 $T$ 가 **Suslin 나무(Suslin tree)** 라는 것은 $T$ 의 모든 사슬과 모든 반사슬이 가산이라는 뜻이다. 서수 $\omega_1$ 을 그대로 나무로 보면 높이가 $\omega_1$ 이지만 자기 자신이 비가산 사슬이므로 Suslin 나무가 아니다. 유한 $0$, $1$ 수열을 연장 관계로 순서 지은 나무는 사슬과 반사슬이 모두 가산이지만 높이가 $\omega$ 이므로 Suslin 나무가 아니다.

# 성질

## 직선과 나무의 동치

Suslin 직선이 존재하는 것과 Suslin 나무가 존재하는 것은 동치다.[^1]

직선에서 나무를 만드는 쪽은 닫힌구간을 차례로 고르는 것이다[^3]. 단계 $\alpha\lt\omega_1$ 마다, 앞 단계에서 고른 구간들의 끝점 전체 $C\_\alpha$ 는 가산이다. $L$ 에는 가산 조밀 부분집합이 없으므로 $C\_\alpha$ 와 만나지 않는 열린구간이 있고, 그 안에서 닫힌구간 $I\_\alpha$ 를 고른다. 이렇게 고른 구간들에 역포함 순서를 주면 나무가 된다. 비교 불가능한 두 구간은 내부가 서로소이므로 ccc 가 반사슬을 가산으로 만든다. 길이 $\omega_1$ 인 사슬이 있으면 그 구간들의 끝점 사이에서 서로소인 열린구간이 비가산 개 생겨 ccc 에 어긋나므로 사슬도 가산이다.

나무에서 직선을 만드는 쪽은 이렇다[^3]. 먼저 나무를 다듬어 각 마디의 직속 후손이 가산 무한 개이고 위로 비가산 개의 마디가 있게 한다. 각 마디의 직속 후손을 유리수 $\mathbb Q$ 와 일대일로 대응시켜 순서를 주고, 가지(branch), 곧 극대 사슬 전체에 사전식 순서(lexicographic order)를 준다. 이것을 완비화(completion)하면 Suslin 직선이 나온다.

## 독립성

[구성가능 우주](constructible-universe.md)에서 Suslin 나무가 존재한다. Jensen 이 마름모 원리 아래에서 Suslin 직선을 지었다[^2]. 그보다 앞서 Jech 와 Tennenbaum 이 강제법으로 Suslin 직선이 있는 모형을 만들었다[^2].

마름모 원리(diamond principle) $\diamondsuit$ 는 각 $\alpha\lt\omega_1$ 에 집합 $A\_\alpha\subseteq\alpha$ 를 주어, $\omega_1$ 의 어떤 부분집합 $A$ 에 대해서도 $A\cap\alpha=A\_\alpha$ 인 $\alpha$ 들의 모임이 정상집합(stationary set)이 되게 하는 열이 있다는 진술이다. 나무를 층마다 지을 때 극한 단계에서 이 열이 예측한 극대 반사슬을 극대로 남겨 두면, 그 반사슬이 위 단계에서 더 자라지 않아 가산으로 묶인다. 구성가능 우주가 $\diamondsuit$ 를 만족하므로 나무가 나온다.

[Martin 의 공리](martins-axiom.md)(Martin's axiom, MA)와 [연속체 가설](continuum-hypothesis.md)의 부정 아래에서 Suslin 나무가 없다. Solovay 와 Tennenbaum 의 결과다[^2]. MA 와 연속체 가설의 부정에서 따라 나오는 $\mathrm{MA}(\aleph_1)$ 은, ccc 부분순서의 조밀집합 $\aleph_1$ 개를 모두 만나는 필터가 있다는 진술이다. 여기서 조밀집합은 Martin 의 공리 문서의 뜻, 곧 모든 원소 아래에 원소를 담는 부분집합이다.

Suslin 나무를 위처럼 다듬은 뒤 거꾸로 세운 순서를 보면, 반사슬이 가산이므로 ccc 이고 $\alpha\lt\omega_1$ 마다 높이가 $\alpha$ 보다 큰 마디의 모임 $D\_\alpha$ 가 조밀하다. $\mathrm{MA}(\aleph_1)$ 로 이 $\aleph_1$ 개의 $D\_\alpha$ 를 모두 만나는 필터를 잡으면, 그 필터는 길이 $\omega_1$ 인 가지가 되어 사슬이 가산이라는 정의에 어긋난다[^3].

구성가능 우주의 공리 V=L 과 MA 에 연속체 가설의 부정을 더한 체계가 각각 ZFC 와 무모순이므로, 두 정리를 합치면 Suslin 가설이 ZFC 와 독립이다. MA 와 연속체 가설의 부정이 성립하는 모형을 만들려고 [반복 강제법](iterated-forcing.md)이 고안되었다[^2].

## 연속체 가설과의 관계

연속체 가설은 Suslin 가설을 결정하지 않는다. $\diamondsuit$ 는 연속체 가설과 Suslin 가설의 부정을 함께 함의하고, 연속체 가설과 Suslin 가설이 함께 성립하는 모형이 있다. 뒤의 것은 Jensen 의 결과다[^2].

위상공간이 ccc 를 만족한다는 것은 서로소인 공집합 아닌 열린집합의 모임이 늘 가산이라는 뜻이다. Suslin 직선 $L$ 이 있으면 곱공간 $L\times L$ 은 ccc 를 만족하지 않는다[^3]. 반면 $\mathrm{MA}(\aleph_1)$ 아래에서는 ccc 공간의 곱이 다시 ccc 다. 따라서 ccc 공간의 곱이 다시 ccc 인가 하는 물음은 ZFC 에서 정해지지 않는다.

# 활용

- 반복 강제법이 이 문제에서 나왔다. 한 번의 [강제법](forcing.md)으로는 새 Suslin 나무가 다시 생길 수 있으므로, 나무를 하나씩 없애는 과정을 $\omega_2$ 번 반복하고 그 반복이 ccc 를 보존함을 보이는 틀이 여기서 만들어졌다.
- 독립성의 다른 예로 Whitehead 문제(Whitehead problem)가 있다. 모든 집합이 구성가능하면 모든 Whitehead 군(Whitehead group)이 자유군이고, Martin 의 공리와 연속체 가설의 부정 아래에서는 자유가 아닌 Whitehead 군이 있다[^4].
- 나무의 조합론을 독립적인 주제로 만들었다. 높이가 $\omega_1$ 이고 모든 층과 모든 가지가 가산인 Aronszajn 나무(Aronszajn tree)는 ZFC 에서 존재하고, 모든 Suslin 나무는 Aronszajn 나무다[^5]. Suslin 나무는 그 가운데 반사슬까지 가산인 특수한 경우라서 존재가 공리에 따라 갈린다.

[^1]: Thomas Jech, *Set Theory*, Third Millennium Edition, Springer (2002), ISBN 3-540-44085-2. Suslin 문제는 4장, 나무는 9장, Suslin 나무의 강제는 15장, Suslin 가설의 독립성은 16장, 마름모 원리는 27장에 있다.
[^2]: Wikipedia, "Suslin's problem", https://en.wikipedia.org/wiki/Suslin%27s_problem
[^3]: logic.univie.ac.at 에 실린 Suslin 문제 자료, 정의 1.11, 보조정리 2.7, 정리 3.9, 정리 6.11, https://www.logic.univie.ac.at/~vfischer/padillamontani.pdf
[^4]: Wikipedia, "Whitehead problem", https://en.wikipedia.org/wiki/Whitehead_problem
[^5]: Wikipedia, "Aronszajn tree", https://en.wikipedia.org/wiki/Aronszajn_tree

# 연관 문서

## 선수지식

- [Martin 의 공리](martins-axiom.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #logic #order_theory #topology
