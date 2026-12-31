# Sacks 강제법

# 개요

**Sacks 강제법(Sacks forcing)** 은 이진 유한 수열의 완전 나무를 조건으로 쓰고, 더 작은 나무를 더 강한 조건으로 두는 [강제법](forcing.md)이다[^1]. 이 강제법으로 실수 하나를 더하면 확대 모형과 바탕 모형 사이에 다른 모형이 끼지 않는다[^2].

연속체는 키우되 실수의 집합에 관한 다른 [기수 불변량](cardinal-characteristics.md)은 하나도 키우고 싶지 않을 때 이 강제법이 필요하다. Sacks 강제법은 Cohen 실수도 무작위 실수도 더하지 않는다[^1]. 그래서 [연속체 가설](continuum-hypothesis.md)이 성립하는 모형에서 Sacks 강제법을 가산지지로 $\omega\_2$ 번 반복하면, 연속체는 $\aleph\_2$ 가 되는데 Cichoń 도표의 기수는 모두 $\aleph\_1$ 로 남는다[^1].

# 직관

$2^{\lt\omega}$ 는 $0$ 과 $1$ 로 된 유한 수열 전체이고, 길이가 하나 늘 때마다 두 갈래로 뻗는 이진 나무로 그릴 수 있다. 이 나무의 무한 가지 하나가 $0$ 과 $1$ 의 무한 수열, 곧 실수 하나다.

조건은 이 이진 나무에서 일부 마디만 남긴 부분나무다. 남긴 나무는 어느 마디에서 위로 올라가도 언젠가 다시 두 갈래로 갈라져야 한다. 그러면 나무의 가지 전체가 Cantor 집합처럼 셀 수 없이 많다. 조건을 강하게 한다는 것은 가지를 쳐 내는 것이다. 일반 필터는 가지를 끝없이 쳐 나가는 방식이고, 남는 가지는 하나뿐이다. 그 가지가 새로 더한 실수다. 이 강제법을 여러 번 쌓으려면 [반복 강제법](iterated-forcing.md)의 가산지지 반복을 쓴다. 가산지지 반복은 properness 를 지키므로, 성질 절에서 보듯 proper 인 Sacks 강제법을 쌓아도 $\aleph\_1$ 이 무너지지 않는다.

[Laver 강제법](laver-forcing.md)은 줄기 위의 마디마다 후계자를 무한히 요구해, 새 실수가 바탕 모형의 함수를 모두 앞지르게 만든다. Sacks 강제법은 갈래를 둘로만 허용하고 그것도 띄엄띄엄 있어도 되게 한다. 이 차이 때문에 Sacks 실수는 빨리 자라지 않고, 바탕 모형의 작은 집합족에 늘 잡힌다.

# 정의

## 완전 나무

유한 수열 $u$ 가 $t$ 의 시작 조각이면 $u\subseteq t$ 로 쓰고, $t$ 뒤에 $i$ 를 붙인 수열을 $t^\frown i$ 로 쓴다. $T\subseteq 2^{\lt\omega}$ 가 **나무(tree)** 라는 것은 $t\in T$ 이고 $u\subseteq t$ 일 때마다 $u\in T$ 라는 뜻이다.

공집합이 아닌 나무 $T$ 가 **완전(perfect)** 하다는 것은 모든 $t\in T$ 에 대해 $s^\frown 0$ 과 $s^\frown 1$ 이 둘 다 $T$ 에 드는 $s\supseteq t$ 가 있다는 뜻이다[^2]. 이때 $s$ 를 $T$ 의 **갈래 마디(splitting node)** 라 한다.

홀수 번째 자리가 모두 $0$ 인 유한 수열 전체의 나무를 보자. 길이가 짝수인 마디에서는 다음 자리가 짝수 번째이므로 $0$ 과 $1$ 을 둘 다 이을 수 있고, 길이가 홀수인 마디에서는 $0$ 만 잇는다. 어느 마디에서든 길이를 하나만 늘리면 갈래 마디에 닿으므로 이 나무는 완전하다. 반면 $0$ 만 이어 붙인 수열 전체의 나무는 갈래 마디가 없어 완전하지 않다.

## 강제 순서

완전 나무 전체를 $\mathbb S$ 라 하고, $T'\subseteq T$ 일 때 $T'$ 이 $T$ 보다 강하다고 둔다[^1][^2]. 위 예에서 $\langle 1\rangle$ 을 지나는 마디만 남긴 나무는 다시 완전하고, 더 강한 조건이다.

$T$ 의 무한 가지, 곧 모든 시작 조각이 $T$ 에 드는 $x\in 2^\omega$ 전체를 $\lbrack T\rbrack$ 로 쓴다. 일반 필터 $G$ 에 대해 $\bigcap\_{T\in G}\lbrack T\rbrack$ 는 한 점이고, 그 점을 **Sacks 실수(Sacks real)** 라 한다.

# 성질

## 융합과 공리 A

갈래 마디 $s$ 의 단계는 $s$ 의 진 시작 조각 가운데 갈래 마디의 개수다. 뿌리에서 가장 가까운 갈래 마디가 $0$ 단계이고, 그 위로 처음 만나는 두 갈래 마디가 $1$ 단계다. $T'\le\_n T$ 는 $T'\subseteq T$ 이고 $T$ 에서 단계가 $n$ 이하인 갈래 마디가 모두 $T'$ 에 남는다는 뜻이다. $T\_{n}\le\_n T\_{n-1}$ 을 만족하는 열을 **융합 수열(fusion sequence)** 이라 하고, 그 교집합 $\bigcap\_n T\_n$ 은 다시 완전 나무다[^2].

이 순서열 $\le\_n$ 으로 Sacks 강제법은 공리 A(Axiom A)를 만족한다[^1]. 공리 A 를 만족하는 강제법은 $\aleph\_1$ 을 무너뜨리지 않고[^1], Sacks 강제법은 [Proper 강제법](proper-forcing.md)의 뜻에서 proper 이다[^3]. 바탕 모형에서 연속체 가설이 성립하면 $\mathbb S$ 는 $\aleph\_2$ 반사슬 조건을 만족해 $\aleph\_2$ 이상의 기수도 모두 보존한다[^2].

## 최소성

모형 $V$ 와 일반 필터 $G$ 사이의 모형 $W$, 곧 $V\subseteq W\subseteq V\lbrack G\rbrack$ 인 [ZFC 공리계](zfc-axioms.md)의 모형은 $W=V$ 이거나 $W=V\lbrack G\rbrack$ 이다[^1]. Jech 는 이 정리를 Sacks 에게 돌린다[^2].

Cohen 실수 $c$ 를 더하면 $c$ 의 짝수 번째 자리만 모은 실수가 다시 Cohen 실수이고, 그 실수가 만드는 모형이 $V$ 와 $V\lbrack c\rbrack$ 사이에 낀다. Sacks 실수 $s$ 에서는 이런 일이 없다. $V\lbrack s\rbrack$ 의 실수 $x$ 가 $V$ 에 없으면 $V\lbrack x\rbrack$ 가 중간 모형이므로 $V\lbrack x\rbrack=V\lbrack s\rbrack$ 이고, $x$ 로부터 $s$ 를 되짚을 수 있다.

## Sacks 성질

[슬랄롬](slaloms.md) 문서의 Sacks 성질은 확대 모형의 새 함수 $x\in\omega^\omega$ 마다, 미리 정한 크기 상한 아래의 슬랄롬이 바탕 모형에 있어 $x$ 를 잡는다는 성질이다[^4]. Sacks 강제법은 이 성질을 갖는다[^1].

이 성질에서 몇 가지가 따라 나온다.

- 확대 모형의 새 함수는 바탕 모형의 함수로 눌린다. 슬랄롬 $S$ 의 각 집합 $S(n)$ 의 최댓값이 그 함수다. 이 성질을 $\omega^\omega$ 유계성($\omega^\omega$-bounding)이라 한다[^3][^4].
- Cohen 실수도 무작위 실수도 더하지 않는다[^1].
- 확대 모형에서 영집합 아이디얼의 공종수는 바탕 모형의 연속체 크기 이하다[^1].

## 초필터의 보존

$\omega$ 위의 비주 초필터(non-principal ultrafilter) $\mathcal U$ 가 **P 점(P-point)** 이라는 것은 $\mathcal U$ 의 원소를 가산 개 고를 때마다 그 모두에 유한개를 빼고 포함되는 원소가 $\mathcal U$ 에 있다는 뜻이다. Sacks 강제법은 P 점을 보존한다[^1]. 곧 바탕 모형의 P 점 초필터는 확대 모형에서도 초필터를 생성한다. 선택 초필터(selective ultrafilter)도 보존된다[^5].

# 활용

- Sacks 모형. 연속체 가설이 성립하는 $V$ 에서 Sacks 강제법을 가산지지로 $\omega\_2$ 번 반복한 확대 모형을 Sacks 모형이라 한다. 반복된 Sacks 강제법의 기본 논문은 Baumgartner 와 Laver 의 것이다[^1]. 이 모형에서 연속체는 정확히 $\aleph\_2$ 이고 Cichoń 도표의 기수는 모두 $\aleph\_1$ 이다[^1].
- 작은 기수 불변량의 동시 실현. Sacks 모형에서 초필터 수 $\mathfrak u$ 와 거의 서로소 수 $\mathfrak a$ 도 $\aleph\_1$ 이다[^3]. 연속체가 $\aleph\_2$ 인데 이 기수들이 모두 $\aleph\_1$ 이다.
- 나무 강제법의 본보기. 조건을 나무로 두고 갈래 조건을 바꾸면 Laver 강제법 같은 다른 나무 강제법이 되고, 융합 논법은 그 모두에서 쓰인다. 공리 A 를 강하게 만족하는 강제법 가운데 가장 간단한 예로 Sacks 강제법을 든다[^4].

[^1]: S. Geschke, S. Quickert, "On Sacks forcing and the Sacks property", B. Löwe, W. Malzkorn, T. Räsch 엮음, *Foundations of the Formal Sciences II* (2000), 1–49, https://www.math.uni-hamburg.de/home/geschke/papers/OnSacks_main.pdf, 정의 21, 22, 26, 보조정리 23, 25, 27, 28, 29, 따름정리 32, 7 절.
[^2]: T. Jech, *Set Theory*, Third Millennium Edition, Springer, ISBN 3-540-44085-2, 15 장 "Forcing with Perfect Trees" 절, 정의 15.32, 정리 15.34, 보조정리 15.35, 15.36.
[^3]: M. Hrušák, "Life in the Sacks model", https://www.matmor.unam.mx/~michael/reprints_files/life_in_the_sacks_model.pdf, 2 절과 정리 III.2.
[^4]: M. Gaspar, S. Geschke, "Borel chromatic numbers of closed graphs and forcing with uniform trees", arXiv:2208.06914, 4 절.
[^5]: A. W. Miller, "Ultrafilters with property (s)", *Proceedings of the American Mathematical Society* 137 (2009), 3115–3121, DOI 10.1090/S0002-9939-09-09919-5.

# 연관 문서

## 선수지식

- [Laver 강제법](laver-forcing.md)
- [슬랄롬](slaloms.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #logic #foundations #measure_theory
