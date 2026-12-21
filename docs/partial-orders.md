# 부분순서

# 개요

**부분순서(partial order)** 는 어떤 두 대상은 크기를 비교하지 못해도 되는 순서다. 옷을 입는 순서에서 속옷은 바지보다 먼저 입어야 하고 양말은 신발보다 먼저 신어야 하지만, 바지와 양말 사이에는 정해진 앞뒤가 없다. 이런 "먼저 해야 한다" 관계는 수의 크기처럼 모든 쌍을 줄 세우지 않는다. 부분순서는 반사성(reflexivity), 반대칭성(antisymmetry), 추이성(transitivity) 세 조건만으로 이런 관계를 다루고, 앞뒤를 지키며 전부를 한 줄로 늘어놓는 방법을 찾는다.

# 직관

옷 네 가지, 속옷, 바지, 양말, 신발에서 "먼저 입어야 한다" 관계는 속옷이 바지 앞, 바지가 신발 앞, 양말이 신발 앞이다. 이 관계를 수의 크기처럼 다루려고 옷마다 번호를 매기면 바지와 양말 가운데 하나의 번호가 더 작아야 한다. 어느 쪽을 골라도 원래 관계에 없던 앞뒤가 생긴다.

그래서 앞뒤가 정해지지 않은 쌍을 그대로 둔다. 남는 조건은 셋이다. 각 옷은 자기 자신과 관계되고, 서로 다른 두 옷이 서로의 앞일 수는 없으며, 속옷이 바지 앞이고 바지가 신발 앞이면 속옷도 신발 앞이다. 이 셋은 [동치관계](equivalence-relations.md)의 세 공리 가운데 대칭성을 반대칭성으로 바꾼 것이다.

## 비교 불가능성

$\lbrace 1\rbrace$ 과 $\lbrace 2\rbrace$ 는 어느 쪽도 다른 쪽을 포함하지 않는다. 부분순서는 이 미결정 상태를 구조의 일부로 인정하고, 억지로 하나의 점수를 매기지 않는다. 여러 기준으로 대상을 평가할 때 기준마다 우열이 엇갈리는 쌍은 비교 불가능하고, 그 순서의 극대원소 모임이 Pareto 최적해다. 기준들을 가중합으로 묶으면 답이 하나로 좁혀지지만 그 답은 가중치의 선택에 달려 있다.

## Hasse 도형

부분순서는 $x\lt y$ 일 때 화살표를 그린 [그래프](graphs.md)로 볼 수 있고, 추이성으로 따라오는 화살표를 지우면 Hasse 도형(Hasse diagram)이 남는다. 반대칭성과 추이성은 이 그래프에 방향 순환이 없다는 조건과 같으므로 부분순서와 [DAG](topological-sort.md)(directed acyclic graph)는 같은 대상이다.

```mermaid
graph BT
  1["{}"] --> 2["{a}"]
  1 --> 3["{b}"]
  1 --> 4["{c}"]
  2 --> 5["{a,b}"]
  3 --> 5
  2 --> 6["{a,c}"]
  4 --> 6
  3 --> 7["{b,c}"]
  4 --> 7
  5 --> 8["{a,b,c}"]
  6 --> 8
  7 --> 8
```

세 원소 집합의 멱집합이다. 아래에서 위로 포함이고 $\lbrace a,b\rbrace$ 와 $\lbrace a,c\rbrace$ 는 비교 불가능하다. 선이 없는 것과 관계가 없는 것은 다르다. $\lbrace\rbrace$ 에서 $\lbrace a,b\rbrace$ 로 가는 직접 선은 없지만 두 원소는 관계되어 있다.

# 정의

## 부분순서 집합

집합 $P$ 위의 이항관계 $\le$ 가 임의의 $x, y, z \in P$ 에 대해 다음 셋을 만족하면 **부분순서** 다.

$$
\begin{aligned}
&x\le x &&\text{반사성}\cr
&(x\le y\thinspace\text{and}\thinspace y\le x)\Rightarrow x=y &&\text{반대칭성}\cr
&(x\le y\thinspace\text{and}\thinspace y\le z)\Rightarrow x\le z &&\text{추이성}
\end{aligned}
$$

$P$ 와 $\le$ 를 함께 지정한 대상을 **부분순서 집합(partially ordered set, poset)** 이라 한다. $x \le y$ 이고 $x \ne y$ 이면 $x \lt y$ 로 쓴다. 두 원소가 $x \le y$ 도 $y \le x$ 도 아니면 **비교 불가능(incomparable)** 하다고 하고, 모든 쌍이 비교 가능하면 **전순서(total order)** 다.

직관 절의 옷에서 $\le$ 는 "같거나 먼저 입는다" 이고, 속옷 $\le$ 바지 $\le$ 신발, 양말 $\le$ 신발이다. 바지와 양말은 비교 불가능하므로 이 순서는 전순서가 아니다.

## 극대와 최대

| 이름 | 조건 | 유일성 |
|---|---|---|
| 최대원소(greatest element) | 모든 $x$ 에 대해 $x \le m$ | 있으면 유일 |
| 극대원소(maximal element) | $m \lt x$ 인 $x$ 가 없음 | 여럿 가능 |
| 상계(upper bound) | 부분집합 $S$ 의 모든 원소보다 크거나 같음 | 여럿 가능 |
| 상한(supremum) | 상계 중 최소인 것 | 있으면 유일 |

최소, 극소, 하계, 하한은 방향을 뒤집어 같게 정의한다. 옷의 순서에서 신발은 최대원소이고, 속옷과 양말은 극소원소이며 최소원소는 없다. $\lbrace 2, 3, 6\rbrace$ 을 나눔 관계로 보아도 $2$ 와 $3$ 이 극소원소이고 최소원소는 없으며 $6$ 은 최대원소다.

## 쌍대 순서

$x \le^\ast y$ 를 $y \le x$ 로 정의하면 $\le^\ast$ 도 부분순서다. 이것을 **쌍대 순서(dual order)** $P^{\mathrm{op}}$ 라 한다. 옷의 순서의 쌍대 순서는 벗는 순서이고, 신발이 최소원소가 된다.

## 격자

모든 두 원소가 상한과 하한을 가지는 poset 이 [격자](order-lattices.md)다. 상한을 $x \vee y$ , 하한을 $x \wedge y$ 로 쓴다. 멱집합은 합집합과 교집합으로 격자이고, 양의 정수의 나눔 관계는 최소공배수와 최대공약수로 격자다.

옷의 순서는 격자가 아니다. 바지와 양말의 상한은 신발이지만, 둘보다 같거나 먼저인 옷이 없어 하한이 없다. 격자에 분배법칙과 보원을 더하면 [Boole 대수](boolean-algebras.md)이고, 보원 대신 더 약한 조건을 두면 [Heyting 대수](heyting-algebras.md)가 된다.

# 성질

## 반대칭성과 대칭성

반대칭성은 대칭성의 부정이 아니다. 대칭성은 관계되면 반대 방향도 관계된다는 조건이고, 반대칭성은 양방향으로 관계되는 것이 자기 자신뿐이라는 조건이다. 두 조건을 동시에 만족하는 관계는 등호의 부분관계뿐이다.

## 극대원소와 최대원소

유한 poset 에서 극대원소가 유일하면 그것이 최대원소다. 무한 poset 에서는 이 명제가 거짓이다. 정수 전체에 원소 $m$ 하나를 따로 더하고 $m$ 을 어느 정수와도 비교하지 않으면 $m$ 은 유일한 극대원소이지만 최대원소가 아니다.

## 쌍대성

부분순서에 관한 정리는 부등호 방향을 뒤집은 정리를 쌍으로 갖는다. 최대와 최소, 상한과 하한, 극대와 극소가 그 쌍을 이룬다. 같은 쌍대성이 [범주](category.md)에서 되풀이된다.


## 선형 확장

유한 poset $P$ 의 부분순서를 보존하는 전순서가 **선형 확장(linear extension)** 이고, 유한 poset 에는 항상 존재한다. 극소원소를 하나 골라 맨 앞에 놓고 남은 집합에서 반복하는 위상정렬 알고리즘이 구성을 준다. 옷의 순서에서 속옷, 양말, 바지, 신발은 선형 확장이다. 무한 poset 에서는 [선택공리](axiom-of-choice.md)에 해당하는 원리가 필요하고, 그 원리를 쓰면 모든 poset 에 선형 확장이 있다는 [Szpilrajn 확장 정리](szpilrajn-extension-theorem.md)가 나온다.

비교 불가능한 쌍의 상대 순서는 자유로우므로 선형 확장은 대개 여럿이다. 선형 확장의 개수는 poset 이 전순서에서 얼마나 먼지를 재고, 이 값을 세는 문제는 $\char35{}\mathrm P$ 완전이다.

## 사슬과 반사슬

원소들이 서로 모두 비교 가능한 부분집합을 **사슬(chain)**, 서로 모두 비교 불가능한 부분집합을 **반사슬(antichain)** 이라 한다. [Dilworth 정리](dilworth-theorem.md)로 유한 poset 을 덮는 데 필요한 사슬의 최소 개수는 최대 반사슬의 크기와 같다. Mirsky 정리(Mirsky's theorem)는 방향을 뒤집어서, 반사슬 덮개의 최소 개수가 최대 사슬의 길이와 같다.

작업 의존 그래프에서 최대 사슬은 총 소요 시간의 하한이고 최대 반사슬은 병렬화로 얻을 수 있는 이득의 상한이다. Dilworth 정리는 [매칭](matchings.md)의 Hall 정리(Hall's theorem)와 동치이고, 최소 사슬 덮개는 이분 그래프 최대 매칭으로 계산한다.

## 정렬 순서와 well-founded 관계

$P$ 의 모든 공집합 아닌 부분집합이 최소원소를 가지면 **정렬 순서(well-order)** 다. 정렬 순서에서는 초한귀납법(transfinite induction)이 성립하고 [서수](ordinals.md) 이론이 여기 선다. 무한 하강 사슬이 없기만 하면 well-founded 라 하며 구조적 귀납과 재귀 정의가 이 조건 위에서 정당화된다. 알고리즘의 정지 증명은 각 단계마다 어떤 well-founded 순서에서 엄밀히 감소함을 보이는 형태다.

## 범주 구조

$P$ 의 원소를 대상으로 삼고 $x \le y$ 일 때 $x$ 에서 $y$ 로 가는 사상을 정확히 하나 두면 범주가 된다. 반사성이 항등사상, 추이성이 합성이며, 반대칭성은 동형인 두 대상이 같다는 조건이다. 이 범주에서 상한은 쌍대곱, 하한은 곱, 최대원소는 종대상(terminal object)이다. 두 대상 사이의 사상이 많아야 하나이므로 범주론의 명제가 부등식으로 환원된다.

# 활용

## 의존과 스케줄링

빌드 시스템, 패키지 관리자, 작업 스케줄러는 선행 관계라는 부분순서를 다룬다. 순환이 생기면 선형 확장이 없으므로 반대칭성과 추이성의 위반을 먼저 검사한다. 최대 사슬이 임계 경로이고 반사슬이 동시 실행 가능한 작업 묶음이다.

## 논리와 타입

명제를 함의로 순서지으면 격자가 되고 합취와 이접이 하한과 상한이다. [직관주의](intuitionism.md) 논리에서는 보원이 없어 Heyting 대수가 된다. 가능세계 사이의 접근가능성을 부분순서로 둔 것이 [Kripke 의미론](kripke-semantics.md)이다. 타입 시스템의 서브타이핑도 부분순서이고, 조건식의 타입은 두 가지의 최소 상계다.

## 정보의 근사

계산 과정의 중간 상태를 확정된 정보의 양으로 순서지으면 재귀 정의의 해가 그 순서의 최소 부동점이 된다. 이 순서에서 비교 불가능성은 서로 모순되는 두 부분 정보다.[^1]

[^1]: William T. Trotter, *Partially Ordered Sets*, in Handbook of Combinatorics. 사슬·반사슬과 Dilworth 정리, 선형 확장의 조합론.

# 연관 문서

## 선수지식

- [동치관계](equivalence-relations.md)
- [순서 이론 개관](order-theory-overview.md)

## 더 알아보기

### 순서와 격자

- [순서론의 격자](order-lattices.md)
- [Dilworth 정리](dilworth-theorem.md)
- [정렬 준순서](well-quasi-orders.md)
- [Galois 연결](galois-connections.md)
- [필터와 그물](filters-and-nets.md)
- [XYZ 부등식](xyz-inequality.md)
- [순서 다면체](order-polytope.md)
- [1/3–2/3 추측](one-third-two-thirds-conjecture.md)
- [Arrow 불가능성 정리](arrow-impossibility-theorem.md)
- [좌순서 군](left-orderable-groups.md)

### 집합론

- [서수](ordinals.md)
- [선택공리](axiom-of-choice.md)

### 알고리즘, 범주, 논리

- [위상정렬](topological-sort.md)
- [균형 이진 탐색 트리](balanced-binary-search-trees.md)
- [이진 힙](binary-heaps.md)
- [비교 정렬](comparison-sorting.md)
- [Chomp](chomp.md)
- [범주](category.md)
- [직관주의 논리의 Kripke 의미론](kripke-semantics.md)

#order_theory #set_theory
