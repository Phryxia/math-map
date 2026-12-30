# Δ 체계 보조정리

# 개요

**Δ 체계 보조정리(Δ-system lemma)** 는 유한집합이 셀 수 없이 많이 모여 있으면, 그 가운데 셀 수 없이 많은 집합을 골라 어느 두 집합의 교집합도 같은 집합이 되게 할 수 있다는 정리다. 정수가 아닌 [실수](real-numbers.md) $t$ 마다, $t$ 이하인 가장 큰 정수 $\lfloor t\rfloor$ 와 $t$ 로 된 집합 $\lbrace\lfloor t\rfloor ,t\rbrace$ 를 둔다. 두 집합은 $\lfloor t\rfloor$ 가 같을 때 그 정수에서 만나고 다를 때 만나지 않는다. $0\lt t\lt 1$ 인 $t$ 만 고르면 어느 두 집합의 교집합도 $\lbrace 0\rbrace$ 이다. 이 보조정리는 먼저 원소 개수가 같은 집합만 남기고, 많은 집합이 공유하는 원소를 하나씩 뿌리에 넣어 가며, 셀 수 없이 많은 유한집합의 어느 모임에서도 이런 부분 모임을 고른다.

# 직관

자연수의 유한 부분집합은 가산 개뿐이므로, 비가산 개의 유한집합은 첫 비가산 [서수](ordinals.md) $\omega_1$ 처럼 더 큰 집합의 원소로 이루어진다. [선택공리](axiom-of-choice.md) 아래에서 가산 개의 가산 집합의 합집합은 가산이므로([기수](cardinality.md)), 비가산 족을 원소 개수에 따라 가산 개의 묶음으로 나누면 어느 한 묶음이 비가산이다. 그래서 모든 집합의 원소가 $n$ 개라고 두어도 된다.

$n=2$ 이면 각 집합은 두 원소로 된 집합이고, 그래프의 간선처럼 두 원소를 잇는다고 볼 수 있다. 어떤 원소 $x$ 가 비가산 개의 간선에 들어 있으면, 그 간선들은 $x$ 를 공유하고 나머지 원소는 서로 달라 교집합이 모두 $\lbrace x\rbrace$ 다.

그런 원소가 없으면 모든 원소가 가산 개의 간선에만 들어 있다. 이때는 앞서 고른 가산 개의 간선과 겹치지 않는 간선을 하나씩 더 고르는 일을 $\omega_1$ 번 되풀이할 수 있다. 앞서 고른 간선의 원소는 가산 개이고 그것들을 지나는 간선도 가산 개이므로, 비가산 족에는 겹치지 않는 간선이 언제나 남는다. 이렇게 고른 $\omega_1$ 개의 간선은 서로 겹치지 않으므로 뿌리 $\varnothing$ 의 Δ 체계다.

# 정의

집합족 $\mathcal F$ 가 **Δ 체계(Δ-system)** 라는 것은, 집합 $r$ 이 있어 $\mathcal F$ 의 서로 다른 두 집합 $A,B$ 가 언제나 $A\cap B=r$ 을 만족한다는 뜻이다. $r$ 을 Δ 체계의 **뿌리(root)** 라 한다. 유한 족의 Δ 체계는 [해바라기 보조정리](sunflower-lemma.md)의 해바라기(sunflower)다.

$\lbrace 1,2\rbrace,\lbrace 1,3\rbrace,\lbrace 1,4\rbrace$ 는 뿌리 $\lbrace 1\rbrace$ 의 Δ 체계다. 개요의 집합 $\lbrace 0,t\rbrace$ ($0\lt t\lt 1$) 들은 뿌리 $\lbrace 0\rbrace$ 의 Δ 체계다. $\lbrace 1,2\rbrace,\lbrace 2,3\rbrace,\lbrace 3,4\rbrace$ 는 두 집합씩의 교집합이 $\lbrace 2\rbrace$, $\lbrace 3\rbrace$, $\varnothing$ 으로 달라 Δ 체계가 아니다.

# 성질

## 뿌리 밖의 부분

서로 다른 $A,B$ 에 대해 $(A\setminus r)\cap(B\setminus r)=(A\cap B)\setminus r=r\setminus r=\varnothing$ 이므로, Δ 체계에서 뿌리 밖의 부분 $A\setminus r$ 은 서로 겹치지 않는다. 위 예에서 $\lbrace 2\rbrace,\lbrace 3\rbrace,\lbrace 4\rbrace$ 가 그렇다.

## Δ 체계 보조정리

Δ 체계 보조정리는 다음이다. $\mathcal A$ 가 유한집합들로 된 비가산 족이면 $\mathcal A$ 의 비가산 부분족 가운데 Δ 체계인 것이 있다.[^1] Kunen 은 이것을 아래 일반 판본의 따름정리로 얻고, 아래의 직접 증명은 연습문제로 남긴다.

증명의 요지는 다음과 같다. 첫 비가산 기수 $\aleph_1$ 개의 집합으로 된 부분족을 골라 그것을 $\mathcal A$ 로 다시 두고, 비가산 개의 집합이 같은 개수 $n$ 의 원소를 가지므로 모든 집합의 원소가 $n$ 개라고 둔다. $n$ 에 대한 귀납법이다.

$n=1$ 이면 서로 다른 한 원소 집합들이 뿌리 $\varnothing$ 의 Δ 체계다. $n\gt 1$ 이고 어떤 $x$ 가 비가산 개의 집합에 들어 있으면, 그 집합들에서 $x$ 를 뺀 족에 귀납 가정을 적용하고 뿌리에 $x$ 를 더한다.

그런 $x$ 가 없으면 $\alpha\lt\omega_1$ 에 대한 초한 귀납으로, 앞서 고른 가산 개의 집합과 겹치지 않는 $A_\alpha\in\mathcal A$ 를 고른다. 앞서 고른 가산 개의 집합의 원소는 가산 개이고, 원소마다 그것을 포함하는 집합은 가산 개뿐이다. 그래서 그 원소 가운데 하나라도 포함하는 집합은 가산 개이고, 겹치지 않는 $A_\alpha$ 가 남는다. 이렇게 고른 집합들이 뿌리 $\varnothing$ 의 Δ 체계다.

## 일반 판본

$\mu^{\lt\lambda}$ 는 크기가 $\lambda$ 미만인 집합에서 크기 $\mu$ 인 집합으로 가는 함수 전체의 크기다. 크기 $\kappa$ 미만인 부분집합 $\kappa$ 개 미만으로 덮이지 않는 기수 $\kappa$ 를 정칙 기수(regular cardinal)라 한다. $\kappa$ 가 정칙 비가산 기수이고 $\lambda\lt\kappa$ 이며 모든 $\mu\lt\kappa$ 에 대해 $\mu^{\lt\lambda}\lt\kappa$ 이면, 원소가 $\lambda$ 개 미만인 집합 $\kappa$ 개 이상으로 된 족은 크기 $\kappa$ 의 Δ 체계를 포함한다.[^1]

$\lambda=\aleph_0$ 이면 무한 $\mu$ 에서는 $\mu^{\lt\aleph_0}=\mu$ 이고 유한 $\mu$ 에서는 $\mu^{\lt\aleph_0}\le\aleph_0$ 이다. 어느 쪽이든 $\kappa$ 보다 작으므로 조건이 저절로 성립한다. 따라서 정칙 비가산 기수 $\kappa$ 개의 유한집합은 크기 $\kappa$ 의 Δ 체계를 포함한다.

# 활용

- [강제법](forcing.md)의 Cohen 강제(Cohen forcing). $\kappa$ 개의 Cohen 실수를 더하는 강제 $\mathrm{Add}(\omega,\kappa)$ 의 조건은 정의역이 유한인 부분함수 $p:\kappa\times\omega\to 2$ 이고, 확장일수록 작다고 놓아 역포함으로 순서를 준다. 두 조건이 공통 확장을 가지면 양립(compatible)한다고 하고, 서로 양립하지 않는 조건의 모임을 반사슬(antichain)이라 한다. 조건 $\aleph_1$ 개가 주어졌다고 하자. 정의역이 같은 조건은 그 정의역 위의 함수 개수만큼, 곧 유한 개뿐이므로 조건 $\aleph_1$ 개의 정의역은 서로 다른 유한집합 $\aleph_1$ 개를 이룬다. 그 가운데 뿌리 $r$ 의 Δ 체계를 이루는 $\aleph_1$ 개를 뽑는다. $r$ 위의 함수 $r\to 2$ 는 유한 개뿐이므로 그 가운데 두 조건이 $r$ 위에서 같고, 두 조건의 합집합이 함수가 되어 양립한다. 따라서 반사슬은 가산이고, 이 [부분순서](partial-orders.md)는 가산 반사슬 조건(countable chain condition)을 만족한다.
- [반복 강제법](iterated-forcing.md)의 유한지지 반복(finite support iteration). 각 조건의 지지(support), 곧 조건이 자명하지 않은 좌표의 유한집합에 Δ 체계 보조정리를 적용한다. 뿌리 $r$ 은 유한이므로 어떤 $\beta$ 에 대해 $r\subseteq\beta$ 이다. 귀납 가정인 앞부분 반복 $P\_\beta$ 의 가산 반사슬 조건으로 $\beta$ 까지가 양립하는 두 조건을 찾고, 뿌리 밖의 지지는 서로 겹치지 않으므로 두 조건을 이어 붙인다.

[^1]: K. Kunen, *Set Theory: An Introduction to Independence Proofs*, Studies in Logic and the Foundations of Mathematics 102, North-Holland (1980), ISBN 0-444-86839-9, II 장 1 절 정리 1.5, 1.6 (49쪽).

# 연관 문서

## 선수지식

- [해바라기 보조정리](sunflower-lemma.md)
- [기수](cardinality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #combinatorics #foundations
