# Bisimulation

# 개요

**Bisimulation** 은 두 상태 그래프의 상태를 짝짓는 관계로, 짝지은 두 상태에서 같은 명제가 참이고 한쪽이 한 걸음 가면 다른 쪽도 짝을 유지하며 한 걸음 따라갈 수 있는 것이다. 동전을 넣은 뒤 차와 커피를 고르게 하는 자판기와, 동전을 넣는 순간 차만 주는 쪽과 커피만 주는 쪽으로 갈라지는 자판기는 나올 수 있는 동작의 열(trace)이 같지만, 둘째 기계에서는 차를 원하는 손님이 커피만 받게 될 수 있다. Bisimulation 은 이런 두 기계를 구별하고, 구별되지 않는 두 상태에서는 [양상 μ 계산](modal-mu-calculus.md)의 모든 식이 같은 참 거짓을 가진다.

# 직관

아래 그림의 두 기계는 양상 μ 계산에서 쓰는 Kripke 구조이고, 파란 글자는 그 상태에서 참인 명제다. 음료 상태의 자기 고리는 음료를 내준 뒤 그대로 머무는 것이다. 기계 A 는 동전을 받은 뒤 $s_1$ 에서 차와 커피를 고르게 하고, 기계 B 는 동전을 받을 때 $t_1$ 이나 $t_2$ 로 갈라진다.

![기계 A 는 s0 에서 paid 인 s1 으로 가고 s1 에서 tea 인 s2 와 coffee 인 s3 으로 갈라지며, 기계 B 는 t0 에서 paid 인 t1 과 t2 로 갈라지고 t1 은 tea 인 t3, t2 는 coffee 인 t4 로 가는 두 상태 그래프](figures/bisimulation-vending.svg)

시작 상태에서 읽을 수 있는 명제의 열은 두 기계가 같다. 아무것도 없는 상태, $\mathit{paid}$, 그 뒤로 $\mathit{tea}$ 가 이어지는 열이거나 $\mathit{coffee}$ 가 이어지는 열이다. 그러나 식 $\Diamond(\mathit{paid}\wedge\Diamond\mathit{tea}\wedge\Diamond\mathit{coffee})$ 는 $s_0$ 에서 참이고 $t_0$ 에서 거짓이다.

차이를 상태 짝짓기로 찾는다. $s_0$ 과 $t_0$ 을 짝지으면 $s_0\to s_1$ 을 따라 B 는 $t_1$ 이나 $t_2$ 로 가야 한다. $t_1$ 로 가면 $s_1\to s_3$ 의 커피를 $t_1$ 이 따라가지 못하고, $t_2$ 로 가면 $s_1\to s_2$ 의 차를 따라가지 못한다. 짝을 유지하며 따라가는 관계가 없으므로 두 시작 상태는 구별된다.

# 정의

## Bisimulation

Kripke 구조 $M=(S,R,L)$ 과 $M'=(S',R',L')$ 이 주어진다. 관계 $Z\subseteq S\times S'$ 가 **bisimulation** 이라는 것은 $(s,s')\in Z$ 일 때마다 다음이 성립한다는 뜻이다.

- $L(s)=L'(s')$ 이다.
- $(s,t)\in R$ 이면 $(s',t')\in R'$ 이고 $(t,t')\in Z$ 인 $t'$ 이 있다.
- $(s',t')\in R'$ 이면 $(s,t)\in R$ 이고 $(t,t')\in Z$ 인 $t$ 가 있다.

$(s,s')$ 을 포함하는 bisimulation 이 있으면 $s$ 와 $s'$ 이 **bisimilar** 하다고 한다.

직관 절의 두 기계에서 $s_2$ 와 $t_3$, $s_3$ 과 $t_4$ 는 bisimilar 하다. $\lbrace(s_2,t_3),(s_3,t_4)\rbrace$ 에서 두 상태는 같은 명제를 가지고, 자기 고리를 자기 고리로 따라간다. $s_1$ 은 $t_1$ 과도 $t_2$ 와도 bisimilar 하지 않으므로 $s_0$ 과 $t_0$ 도 bisimilar 하지 않다.

## 펼친 나무

상태 $s$ 에서 시작하는 유한 경로 $s\thinspace s_1\cdots s_k$ 를 상태로 하고, 경로를 한 걸음 늘이는 것을 전이로, 경로의 마지막 상태의 명제를 그 상태의 명제로 둔 Kripke 구조를 $s$ 에서 **펼친 나무(unfolding)** 라 한다. 경로를 그 마지막 상태와 짝짓는 관계가 bisimulation 이므로, $s$ 와 펼친 나무의 뿌리는 bisimilar 하다.

# 성질

## 식의 불변성

$s$ 와 $s'$ 이 bisimilar 하면 양상 μ 계산의 모든 닫힌 식 $\varphi$ 에서 $M,s\models\varphi$ 와 $M',s'\models\varphi$ 가 동치다. 식의 구성에 대한 귀납으로 증명한다. $\Diamond$ 는 bisimulation 의 둘째와 셋째 조건이 그대로 옮기고, 고정점은 근사열의 각 단계가 bisimilar 한 상태를 함께 포함한다는 것을 단계에 대한 귀납으로 보인다.

직관 절에서 $s_0$ 과 $t_0$ 을 가르는 식이 있었으므로, 불변성의 대우로도 둘이 bisimilar 하지 않다.

## Hennessy–Milner 정리

모든 상태의 다음 상태가 유한 개인 두 Kripke 구조에서, $s$ 와 $s'$ 이 bisimilar 한 것은 고정점 연산자가 없는 양상 논리의 모든 식에서 같은 참 거짓을 가지는 것과 동치다.[^1] 한쪽 방향은 불변성이다. 반대 방향에서는 같은 식을 만족하는 상태의 짝 전체가 bisimulation 이 됨을 보인다. 다음 상태가 유한 개이므로, 따라갈 상태가 없으면 후보마다 그 후보를 가르는 식을 하나씩 모아 유한한 논리곱으로 만들 수 있다.

## 가장 큰 bisimulation 의 계산

Bisimulation 들의 합집합은 bisimulation 이고, 가장 큰 bisimulation 은 관계 위의 단조 사상의 최대 고정점이다. 유한한 구조에서는 같은 명제를 가진 상태끼리 묶은 분할에서 시작해, 한 블록 안의 두 상태가 다른 블록으로 가는 전이의 유무에서 다르면 블록을 쪼개는 일을 되풀이한다. Paige 와 Tarjan 의 분할 세분 알고리즘은 이것을 상태 $n$ 개, 전이 $m$ 개에서 $O(m\log n)$ 시간에 한다.[^2]

## 논리의 특징 짓기

[1차 논리](first-order-logic.md)의 식 가운데 bisimulation 에 대해 불변인 것은 고정점 없는 양상 논리의 식과 같은 표현력을 가진다(van Benthem 정리).[^3] 단항 2차 논리의 식 가운데 bisimulation 에 대해 불변인 것은 양상 μ 계산의 식과 같은 표현력을 가진다(Janin–Walukiewicz 정리).[^4]

# 활용

- 상태 공간 줄이기. bisimilar 한 상태를 하나로 합친 몫 구조에서도 양상 μ 계산과 [계산 나무 논리](computation-tree-logic.md)의 식이 같은 값을 가지므로, 모델 검사 전에 가장 큰 bisimulation 으로 상태 수를 줄인다.
- 나무 모형 성질. 만족되는 양상 μ 계산의 식은 펼친 나무에서도 만족되므로 나무 위에서만 따져도 된다. 이것이 [Rabin 나무 정리](rabin-tree-theorem.md)의 나무 오토마타로 만족 가능성을 판정하는 근거다.
- 병행 프로세스의 동치. 프로세스 대수에서 두 프로세스가 같다는 것을 전이에 행동 이름을 붙인 그래프의 bisimilarity 로 정한다. 직관 절의 두 기계는 같은 동작 열을 내지만 같은 프로세스가 아니다.

[^1]: M. Hennessy, R. Milner, "Algebraic laws for nondeterminism and concurrency", Journal of the ACM 32 (1985), 137–161.

[^2]: R. Paige, R. E. Tarjan, "Three partition refinement algorithms", SIAM Journal on Computing 16 (1987), 973–989.

[^3]: J. van Benthem, Modal Correspondence Theory, PhD thesis, University of Amsterdam (1976).

[^4]: D. Janin, I. Walukiewicz, "On the expressive completeness of the propositional mu-calculus with respect to monadic second order logic", CONCUR 1996, Lecture Notes in Computer Science 1119, Springer (1996), 263–277.

# 연관 문서

## 선수지식

- [양상 μ 계산](modal-mu-calculus.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic
