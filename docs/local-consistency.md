# 국소 일관성

# 개요

**국소 일관성(local consistency)** 은 [제약 만족 문제](constraint-satisfaction-problems.md)(constraint satisfaction problem, CSP)의 인스턴스에서 변수를 두세 개씩만 보며 함께 쓸 수 없는 값의 조합을 지워 나가는 방법이다. 다섯 정점이 고리로 이어진 그래프를 두 색으로 칠할 수 있는지 묻는다. 이웃한 두 정점만 보면 어느 정점에 어느 색을 주어도 이웃에 다른 색을 줄 수 있어 모순이 보이지 않는다.

정점 셋씩 보며 두 정점 사이에 허용되는 색 조합을 줄여 가면, 조합이 하나도 남지 않는 정점 쌍이 생겨 칠할 수 없다는 것이 드러난다. 이런 검사만으로 해의 존재가 판정되는 틀을 유계 폭(bounded width)을 갖는다고 하고, Barto 와 Kozik 은 어느 틀이 그런지를 다형사상으로 정했다.

# 직관

고리 $v_1v_2v_3v_4v_5v_1$ 의 정점을 색 $0,1$ 로 칠하되 이웃한 두 정점은 색이 달라야 한다. 정점 하나와 그 이웃 하나만 보면 $v_1$ 의 색이 $0$ 이든 $1$ 이든 $v_2$ 에 다른 색을 줄 수 있다. 어느 값도 지워지지 않는다.

정점 쌍마다 허용되는 색의 순서쌍을 적는다. 처음에 이웃한 쌍은 $\lbrace (0,1),(1,0)\rbrace$ 이고, 이웃하지 않은 쌍은 네 조합이 모두 허용된다. 쌍 $(v_1,v_3)$ 에서 $(0,1)$ 을 보면, $v_2$ 는 $v_1$ 과 달라 $1$ 이고 $v_3$ 과 달라 $0$ 이어야 하므로 맞는 색이 없다. 그래서 $(v_1,v_3)$ 에는 같은 색 $\lbrace (0,0),(1,1)\rbrace$ 만 남는다.

같은 일을 $v_3$ 을 거쳐 $(v_1,v_4)$ 에 하면 다른 색만 남고, $v_4$ 를 거쳐 $(v_1,v_5)$ 에 하면 같은 색만 남는다. 그런데 $v_5$ 와 $v_1$ 은 이웃이라 다른 색이어야 한다. 두 조건을 함께 만족하는 조합이 없으므로 칠할 수 없다.

고리의 정점이 여섯이면 같은 계산에서 $(v_1,v_6)$ 에 다른 색이 남아 이웃 조건과 맞고, 실제로 칠할 수 있다. 두 색 색칠에서는 셋씩 보는 이 검사가 해의 존재를 정확히 판정한다.

# 정의

## 경로 일관성

정의역 $D$ 위의 이항 관계로 된 인스턴스를 본다. 변수 쌍 $(u,v)$ 마다 허용 조합의 집합 $P\_{uv}\subseteq D^2$ 을 둔다. 처음에는 제약 $(u,v)$ 가 있으면 그 관계로, 없으면 $D^2$ 으로 둔다.

다음 규칙을 더 바뀌는 것이 없을 때까지 되풀이하는 것을 **경로 일관성(path consistency)** 검사라 한다. 세 변수 $u,v,w$ 에 대해 $(a,b)\in P\_{uv}$ 인데 $(a,c)\in P\_{uw}$ 이고 $(c,b)\in P\_{wv}$ 인 $c$ 가 없으면 $(a,b)$ 를 $P\_{uv}$ 에서 지운다. 어떤 $P\_{uv}$ 가 비면 해가 없다고 답한다.

직관 절의 계산이 이 규칙이다. $u=v_1$, $w=v_2$, $v=v_3$ 에서 $(0,1)$ 과 $(1,0)$ 이 지워졌다.

## (k, l)-일관성과 유계 폭

$1\le k\le l$ 이다. 변수 $k$ 개 이하의 집합 $K$ 마다 허용하는 부분 할당의 모음을 둔다. $K$ 를 포함하는 변수 $l$ 개 이하의 집합 $L$ 가운데, 그 부분 할당을 $L$ 위로 넓혀 $L$ 안의 제약과 모음을 모두 지키게 할 수 없는 것이 하나라도 있으면 그 부분 할당을 지운다.

이것을 더 바뀌는 것이 없을 때까지 되풀이하는 것이 **(k, l)-일관성((k, l)-consistency)** 검사다. 경로 일관성은 $(2,3)$-일관성이다. $l$ 이 고정되면 변수가 $n$ 개인 인스턴스에서 $n^l$ 의 다항식 시간에 끝난다.

틀 $\Gamma$ 의 모든 인스턴스에서 $(k,l)$-일관성 검사가 빈 모음을 만들지 않는 것과 해가 있는 것이 동치이면 $\mathrm{CSP}(\Gamma)$ 가 **폭(width)** $(k,l)$ 을 갖는다고 한다. 어떤 $(k,l)$ 에 대해 폭 $(k,l)$ 을 가지면 **유계 폭(bounded width)** 을 갖는다고 한다.

# 성질

## 다수 연산과 폭 (2, 3)

$\Gamma$ 가 다수 연산 $m(x,x,y)=m(x,y,x)=m(y,x,x)=x$ 를 다형사상으로 가지면 $\mathrm{CSP}(\Gamma)$ 는 폭 $(2,3)$ 을 갖는다[^1]. 두 색 색칠의 다수결이 이 경우이고, 직관 절의 판정이 이 정리의 예다. 더 일반적으로 $m$ 항 거의 만장일치 연산이 다형사상이면 폭 $(m-1,m)$ 을 갖는다.

증명의 요지. 경로 일관성을 통과한 인스턴스에서 변수를 하나씩 정해 간다. 다수 연산이 다형사상이면 Baker–Pixley 정리(Baker–Pixley theorem)로 각 관계가 두 자리씩의 사영으로 정해지므로, 남은 쌍 조건들을 함께 만족하는 값이 늘 존재한다.

## Barto–Kozik 정리

$\Gamma$ 를 [핵](graph-cores.md)으로 줄이고 상수 관계를 더한 틀이라 하자. $\mathrm{CSP}(\Gamma)$ 가 유계 폭을 갖는 것과 $\Gamma$ 가 $3$ 이상의 모든 항수에서 약한 거의 만장일치 연산(weak near-unanimity operation, WNU)을 다형사상으로 갖는 것은 동치다[^2]. 이 판정 기준은 Larose 와 Zádori 가 추측한 것이다.

유계 폭을 갖는 틀은 모두 폭 $(2,3)$ 을 갖는다[^3]. 곧 유계 폭인지 아닌지만 갈리고, 경로 일관성보다 넓게 보는 검사로 새로 풀리는 틀은 없다.

## 법 2 일차방정식

관계 $x+y+z\equiv c\pmod 2$ 들로 된 틀은 유계 폭을 갖지 않는다. 이 틀에 상수 관계를 더한 틀의 다형사상은 $f(x_1,\dots,x_m)=\sum a_ix_i$ 이고 $\sum a_i\equiv 1$ 인 꼴이다. $f$ 가 WNU 이면 한 자리만 바꾼 결과가 자리에 무관해야 하므로 $a_i$ 가 모두 같고, $ma\equiv 1\pmod 2$ 이다. $m=4$ 이면 이 식을 만족하는 $a$ 가 없으므로 $4$ 항 WNU 가 없다.

이 틀은 [Gauss 소거법](gaussian-elimination.md)으로 다항시간에 풀리지만 국소 일관성으로는 풀리지 않는다. Feder 와 Vardi 는 모든 $k$ 에 대해 $(k,k+1)$-일관성 검사를 통과하면서 해가 없는 연립방정식이 있음을 보였다[^4].

# 활용

- 풀이기의 전처리. 일정 짜기와 퍼즐의 일반 풀이기는 되추적 전에 국소 일관성으로 값을 줄인다. 유계 폭인 틀에서는 이 단계만으로 답이 나온다.
- [2SAT](two-satisfiability.md). 리터럴 둘짜리 절의 관계는 다수결을 다형사상으로 가지므로 경로 일관성으로 판정된다. 함의 그래프로 하는 풀이와 결과가 같다.
- Horn 절의 충족 가능성. $\min(x,y)$ 가 다형사상인 틀은 관계의 최대 항수를 $r$ 이라 할 때 폭 $(1,r)$ 을 갖고, 단위 전파(unit propagation)가 이 경우의 국소 일관성이다.
- Datalog 로 적는 질의. $\mathrm{CSP}(\Gamma)$ 가 유계 폭을 갖는 것은 해가 없는 인스턴스의 모임이 Datalog 프로그램으로 정의되는 것과 동치다[^4]. 데이터베이스 질의 언어로 판정할 수 있는 틀이 이것으로 정해진다.

[^1]: P. Jeavons, D. Cohen, M. C. Cooper, "Constraints, consistency and closure", *Artificial Intelligence* 101 (1998), 251–265.
[^2]: L. Barto, M. Kozik, "Constraint satisfaction problems solvable by local consistency methods", *Journal of the ACM* 61 (2014), Article 3.
[^3]: L. Barto, "The collapse of the bounded width hierarchy", *Journal of Logic and Computation* 26 (2016), 923–943.
[^4]: T. Feder, M. Y. Vardi, "The computational structure of monotone monadic SNP and constraint satisfaction", *SIAM Journal on Computing* 28 (1998), 57–104.

# 연관 문서

## 선수지식

- [제약 만족 문제](constraint-satisfaction-problems.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complexity #algorithms #logic
