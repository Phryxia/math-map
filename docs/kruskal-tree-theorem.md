# Kruskal 나무 정리

# 개요

**Kruskal 나무 정리(Kruskal's tree theorem)** 는 뿌리 있는 유한 나무를 아무렇게나 무한히 늘어놓으면 반드시 앞의 나무 하나가 뒤의 나무 하나 안에 들어간다는 정리다. 나무를 하나씩 그려 가면서, 앞에 그린 어느 나무도 새 나무 안에 들어가지 않게 하는 놀이를 생각한다. 첫 나무로 마디 셋이 한 줄로 이어진 나무를 그리면, 그 뒤의 나무는 뿌리와 뿌리에 바로 달린 마디들로만 이루어져야 한다.

Kruskal 나무 정리는 나무를 어떻게 고르든 이 놀이가 유한 번에 끝남을 보인다. 끝나기까지의 길이는 선택에 따라 얼마든지 길어질 수 있다. 이 정리, 그리고 나무의 마디 수에 상한을 두어 유한한 열에 대한 진술로 바꾼 유한판은 [역수학](reverse-mathematics.md)의 체계 $\mathrm{ATR}\_0$(arithmetical transfinite recursion, 산술적 초한 재귀)에서 증명되지 않는다. $\mathrm{ATR}\_0$ 은 산술적으로 정의되는 집합을 정렬순서를 따라 초한 번 되풀이해 만들 수 있다는 공리를 둔 [2차 산술](second-order-arithmetic.md)의 체계다.

# 직관

뿌리 있는 나무에서 마디 $u$ 의 깊이는 뿌리에서 $u$ 까지 가는 길의 간선 수이고, 나무의 높이는 마디 깊이의 최댓값이다. 뿌리에서 $v$ 로 가는 길이 $u$ 를 지나면 $u$ 를 $v$ 의 조상이라 한다. 뿌리에 잎만 달린 높이 $1$ 이하의 나무를 별이라 한다.

마디 셋이 한 줄로 이어진 나무를 $T_1$ 로 그린다. 그 뒤의 나무 $T$ 에 $T_1$ 이 들어가지 않으려면 $T$ 에는 깊이가 $2$ 인 마디가 없어야 한다. 그러므로 $T_2,T_3,\dots$ 는 별이다.

![마디 셋이 한 줄인 나무 T1, 뿌리에 잎 다섯이 달린 나무 T2, 뿌리에 잎 넷이 달린 나무 T3](figures/kruskal-tree-theorem-bad-sequence.svg)

잎이 $a$ 개인 별은 잎이 $b\ge a$ 개인 별에 들어간다. 그래서 그림처럼 $T_2$ 를 잎 다섯 개의 별로 그리면 $T_3$ 은 잎이 넷 이하인 별이어야 한다. 잎의 수는 줄어들기만 하고, 잎이 없는 별인 마디 하나뿐인 나무는 모든 나무에 들어가므로 그 뒤에는 나무를 더 그릴 수 없다. 그래서 $T_2$ 뒤에는 많아야 다섯 그루가 더 온다.

$T_2$ 를 잎 $1000$ 개의 별로 그렸다면 $T_2$ 뒤에 천 그루까지 더 그릴 수 있다. 놀이의 길이에는 미리 정한 상한이 없지만 어느 경우든 유한 번에 끝난다. 높이가 $1$ 이하인 나무에서 이것은 줄어들기만 하는 자연수의 열이 유한 번에 끝난다는 사실이고, 이 정리는 높이에 제한이 없는 나무에서도 같은 결론을 낸다.

# 정의

## 나무의 매장

뿌리 있는 유한 나무 $T$ 의 두 마디 $u,v$ 에 대해, 뿌리에서 $u$ 로 가는 길과 $v$ 로 가는 길이 함께 지나는 가장 아래 마디, 곧 가장 가까운 공통 조상(lowest common ancestor)을 $u\wedge v$ 로 쓴다. 뿌리 있는 유한 나무 $T$ 에서 $T'$ 로의 **매장(embedding)** 은 마디 사이의 단사 사상 $f$ 로서 모든 $u,v$ 에 대해 다음을 만족하는 것이다.

$$
f(u\wedge v)=f(u)\wedge f(v)
$$

매장이 존재하면 $T\le T'$ 로 쓴다. $u$ 가 $v$ 의 조상이면 $u\wedge v=u$ 이므로 $f(u)=f(u)\wedge f(v)$ 이고, 그래서 $f(u)$ 는 $f(v)$ 의 조상이다. $f$ 가 단사이므로 한 줄로 이어진 세 마디는 한 줄로 이어진 서로 다른 세 마디로 가고, 그래서 직관 절의 $T_1$ 은 깊이가 $2$ 이상인 마디가 있는 나무에만 들어간다.

예를 들어 뿌리에 잎 둘이 달린 나무 $V$ 는 마디 셋인 한 줄 나무에 들어가지 않는다. 뿌리를 맨 위 마디로, 두 잎을 가운데와 맨 아래 마디로 보내면 조상 관계는 지켜진다. 그러나 두 잎의 $\wedge$ 인 뿌리는 맨 위로 가는데 두 상의 $\wedge$ 는 가운데 마디여서 등식이 깨진다. 다른 단사 사상도 마찬가지다.

## 이름 붙은 나무

[정렬 준순서](well-quasi-orders.md) $(Q,\le)$ 를 둔다. 마디마다 $Q$ 의 원소를 이름으로 붙인 나무 사이의 매장은 위의 조건에 더해 마디 $u$ 의 이름이 $f(u)$ 의 이름 이하인 것이다. $Q$ 가 원소 하나뿐이면 이름 없는 나무의 매장이다. 예를 들어 $Q=(\mathbb N,\le)$ 이면, 이름이 $2$ 인 마디 하나뿐인 나무는 이름이 $3$ 인 마디가 있는 나무에 들어가지만, 모든 마디의 이름이 $1$ 인 나무에는 들어가지 않는다.

# 성질

## Kruskal 정리

정리. $Q$ 가 정렬 준순서이면 $Q$ 로 이름 붙인 뿌리 있는 유한 나무 전체는 매장 관계 $\le$ 에 대해 정렬 준순서다. J. B. Kruskal 이 1960 년에 증명했다[^1].

증명의 요지. C. St. J. A. Nash-Williams 의 최소 나쁜 수열(minimal bad sequence) 논증을 쓴다[^2]. 나쁜 수열은 $i\lt j$ 인 어떤 쌍에서도 $T_i\le T_j$ 가 성립하지 않는 무한 수열이다. 나쁜 수열이 있다고 하고, $T_1$ 은 나쁜 수열의 첫 항이 될 수 있는 마디 수가 가장 작은 나무, $T_2$ 는 $T_1,T_2$ 로 시작하는 나쁜 수열이 있는 가장 작은 나무로 차례로 고른다.

$T_i$ 의 뿌리의 자식마다 그 자식을 뿌리로 하는 부분나무가 있다. 이 부분나무 전체의 집합 $B$ 가 정렬 준순서임을 보인다. $B$ 에 나쁜 수열이 있다고 하자. 각 $T_k$ 의 자식 부분나무는 유한 개이고 나쁜 수열에는 같은 항이 두 번 올 수 없으므로, 그 수열에서 무한 부분수열 $S_1,S_2,\dots$ 를 골라 $S_l$ 이 $T_{k(l)}$ 의 자식 부분나무이고 $k(1)\lt k(2)\lt\cdots$ 가 되게 할 수 있다. 수열 $T_1,\dots,T_{k(1)-1},S_1,S_2,\dots$ 에서 $l\lt m$ 이면 $S_l\le S_m$ 이 아니다. $i\lt k(1)$ 이고 $T_i\le S_l$ 이면, 부분나무는 그 나무에 매장되므로 $T_i\le T_{k(l)}$ 이고 $i\lt k(l)$ 이어서 모순이다. 그래서 이 수열은 나쁜 수열인데 $S_1$ 은 $T_{k(1)}$ 보다 마디가 적어 $T_{k(1)}$ 의 선택과 모순이다.

$T_i$ 의 뿌리 이름을 $q_i\in Q$, 자식 부분나무들을 아무 순서로 늘어놓은 유한 열을 $\sigma_i\in B^\ast$ 로 둔다. Higman 보조정리(Higman's lemma)로 $B^\ast$ 는 부분열 매장 관계로 정렬 준순서이고, 정렬 준순서 둘을 성분마다 비교한 곱 $Q\times B^\ast$ 도 정렬 준순서다. 그래서 $i\lt j$ 이면서 $q_i\le q_j$ 이고 $\sigma_i$ 의 항들이 $\sigma_j$ 의 한 부분열의 항들에 차례로 매장되는 쌍이 있다. 뿌리를 뿌리로 보내고 서로 다른 자식 부분나무를 서로 다른 자식 부분나무로 보내면 $\wedge$ 가 지켜지므로 $T_i\le T_j$ 이고, 수열이 나쁘다는 것과 모순이다.

## 유한판

정리. 모든 자연수 $n$ 에 대해 자연수 $N$ 이 있어서, $T_i$ 의 마디가 $n+i$ 개 이하인 이름 없는 나무의 열 $T_1,\dots,T_N$ 에는 반드시 $i\lt j$ 이고 $T_i\le T_j$ 인 쌍이 있다.

증명의 요지. 그런 $N$ 이 없으면 길이마다 나쁜 유한 열이 있다. 크기 조건을 지키는 나쁜 유한 열들을 마디로 두고, 열 하나를 그 뒤에 한 항을 붙인 열과 이어 나무를 만든다. 마디 수의 상한 때문에 각 자리에 올 수 있는 나무가 유한 개이므로 이 나무는 마디마다 자식이 유한 개다. 이 나무는 무한하므로 [König 보조정리](konig-lemma.md)(Kőnig's lemma)로 무한한 가지가 있고, 그 가지가 무한 나쁜 수열이 되어 Kruskal 정리와 모순이다.

H. Friedman 은 이 유한판이 $\mathrm{ATR}\_0$ 에서 증명되지 않음을 보였고, S. G. Simpson 이 그 증명을 출판했다[^3]. 유한판은 자연수에 대한 진술이어서, 무한 집합을 말하지 않는 참인 진술이 $\mathrm{ATR}\_0$ 에서 증명되지 않는 예가 된다.

## 증명 강도

$\mathrm{ATR}\_0$ 의 증명론적 서수(proof-theoretic ordinal)는 Feferman–Schütte 서수(Feferman–Schütte ordinal) $\Gamma_0$ 다. $\mathrm{ATR}\_0$ 은 $\Gamma_0$ 보다 작은 서수 표기 하나하나의 정렬성(well-foundedness)은 증명하지만 $\Gamma_0$ 의 정렬성은 증명하지 못한다. $\Gamma_0$ 보다 작은 [서수](ordinals.md)마다 나무를 하나씩 대응시켜, 앞 서수의 나무가 뒤 서수의 나무에 매장되면 앞 서수가 뒤 서수 이하가 되게 할 수 있다. 그러면 서수가 줄어드는 무한열은 나무의 나쁜 수열이 되어, Kruskal 정리로부터 $\Gamma_0$ 의 정렬성이 나온다. 그래서 Kruskal 정리는 $\mathrm{ATR}\_0$ 에서 증명되지 않는다.

## TREE 함수

마디마다 $\lbrace 1,\dots,k\rbrace$ 의 이름을 붙인 나무를 본다. 이름은 같은지만 비교한다. 곧 이름 붙은 나무의 정의에서 $Q$ 를 서로 다른 원소끼리는 비교되지 않는 원소 $k$ 개의 순서로 둔다. $T_i$ 의 마디가 $i$ 개 이하이고 $i\lt j$ 이면 $T_i\not\le T_j$ 인 열 $T_1,\dots,T_m$ 가운데 가장 긴 것의 길이 $m$ 을 $\mathrm{TREE}(k)$ 라 한다.[^4] 이름 붙은 나무의 Kruskal 정리와 König 보조정리로 이 값은 유한하다.

$\mathrm{TREE}(1)=1$ 이다. 첫 나무가 마디 하나뿐이고 그 마디는 어느 나무에나 들어가기 때문이다. $\mathrm{TREE}(2)=3$ 이다. 첫 나무는 마디 하나뿐이고 그 이름을 $1$ 이라 하면, 뒤의 나무에는 이름 $1$ 이 없어야 한다. 둘째 나무는 이름 $2$ 인 마디 둘을 이은 것이고, 셋째 나무는 이름 $2$ 인 마디 하나다. 셋째 나무는 이름 $2$ 가 있는 모든 나무에 들어가므로 넷째 나무는 없다.[^4]

# 활용

- 항 다시 쓰기(term rewriting)의 종료. 함수 기호가 유한 개이면, 부분항보다 크고 문맥 안에서 순서가 보존되는 단순화 순서(simplification ordering)에는 Kruskal 정리로 무한 감소열이 없다.[^5] 항을 함수 기호가 이름인 나무로 보면, 단순화 순서는 한 항이 다른 항에 매장되면 매장된 쪽을 작게 두는 순서여서 Kruskal 정리가 그대로 쓰인다. 그래서 규칙마다 왼쪽 항이 오른쪽 항보다 큰 단순화 순서가 있으면 다시 쓰기가 끝난다. 재귀 경로 순서(recursive path ordering)가 이런 순서의 예다.
- [그래프 마이너](graph-minors.md). Robertson–Seymour 정리는 유한 그래프가 마이너 관계로 정렬 준순서라는 정리다. 그 증명의 한 단계로 Robertson 과 Seymour 는 [나무폭](treewidth.md)이 유계인 그래프들이 마이너 관계로 정렬 준순서임을 보이고, 이것으로 첫 그래프가 평면 그래프인 열에서 Wagner 추측을 얻는다. 두 저자는 이 결과를 Kruskal 의 결과를 강화한 것이라 적는다.[^6] 마이너 관계는 Kruskal 정리의 매장보다 약한 순서여서, 마이너의 정렬 준순서가 Kruskal 정리를 포함하지는 않는다.
- 역수학. [Paris–Harrington 정리](paris-harrington.md)는 증명론적 서수가 $\varepsilon_0$ 인 Peano 산술(Peano arithmetic, PA)에서 증명되지 않는 유한 조합론 진술이다. $\mathrm{ATR}\_0$ 은 증명론적 서수가 $\Gamma_0$ 이어서 PA 보다 강한데, Kruskal 정리의 유한판은 $\mathrm{ATR}\_0$ 에서도 증명되지 않는다.

[^1]: J. B. Kruskal, "Well-quasi-ordering, the tree theorem, and Vazsonyi's conjecture", Transactions of the American Mathematical Society 95 (1960), 210–225, DOI 10.1090/S0002-9947-1960-0111704-1.
[^2]: C. St. J. A. Nash-Williams, "On well-quasi-ordering finite trees", Proceedings of the Cambridge Philosophical Society 59 (1963), 833–835, DOI 10.1017/S0305004100003844.
[^3]: S. G. Simpson, "Nonprovability of certain combinatorial properties of finite trees", in L. A. Harrington 외 엮음, Harvey Friedman's Research on the Foundations of Mathematics, Studies in Logic and the Foundations of Mathematics, North-Holland (1985), 87–117.
[^4]: TREE Function, Wolfram MathWorld, https://mathworld.wolfram.com/TREEFunction.html
[^5]: N. Dershowitz, "Orderings for term-rewriting systems", Theoretical Computer Science 17 (1982), 279–301, DOI 10.1016/0304-3975(82)90026-3.
[^6]: N. Robertson, P. D. Seymour, "Graph minors. IV. Tree-width and well-quasi-ordering", Journal of Combinatorial Theory, Series B 48 (1990), 227–254, DOI 10.1016/0095-8956(90)90120-O.

# 연관 문서

## 선수지식

- [정렬 준순서](well-quasi-orders.md)

## 더 알아보기

아직 연결한 문서가 없다.

#order_theory #combinatorics #logic
