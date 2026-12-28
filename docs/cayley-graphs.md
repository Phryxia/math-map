# Cayley 그래프

# 개요

**Cayley 그래프(Cayley graph)** 는 군의 원소를 점으로 두고, 미리 고른 원소 몇 개를 오른쪽에 곱하는 관계를 선으로 이은 그래프다. 카드 세 장 A, B, C 의 순서를 "앞의 두 장을 맞바꾸기" 와 "맨 앞 카드를 맨 뒤로 보내기" 두 동작으로만 바꿀 때, ABC 에서 CBA 까지 가장 적게 몇 번 움직여야 하는가 하는 물음이 이 꼴이다.

Cayley 그래프는 배치를 점으로, 동작 한 번을 선으로 그려 이 물음을 그래프에서 가장 짧은 경로의 길이로 바꾼다.

# 직관

카드 세 장의 배치는 여섯 가지다. 앞의 두 장을 맞바꾸는 동작을 $s$, 맨 앞 카드를 맨 뒤로 보내는 동작을 $r$ 이라 한다. ABC 에 $s$ 를 하면 BAC 이고, $r$ 을 하면 BCA 다. $r$ 을 거꾸로 하는 동작, 곧 맨 뒤 카드를 맨 앞으로 보내는 것도 허용한다.

배치 여섯 개를 점으로 놓고, 동작 한 번으로 오가는 두 배치를 선으로 잇는다. 아래 그림에서 파란 실선은 $r$, 빨간 점선은 $s$ 다. $r$ 을 세 번 하면 제자리라 $r$ 선은 삼각형 두 개를 이루고, $s$ 선은 두 삼각형의 대응하는 꼭짓점을 잇는다.

![카드 세 장의 배치 여섯 개를 점으로 두고, 맨 앞 카드를 맨 뒤로 보내는 동작을 파란 실선으로, 앞의 두 장을 맞바꾸는 동작을 빨간 점선으로 이은 그래프. 바깥 삼각형 ABC, BCA, CAB 와 안쪽 삼각형 BAC, ACB, CBA 가 점선 세 개로 이어져 있다](figures/cayley-graphs-s3.svg)

ABC 와 선으로 이어진 배치는 BCA, CAB, BAC 셋이고 CBA 는 없다. ABC 에서 $r$ 로 BCA 에 가고 $s$ 로 CBA 에 가므로 가장 짧은 경로의 길이는 $2$ 다. 그림에서 어느 두 점 사이의 거리도 $2$ 를 넘지 않으므로, 어느 배치에서 어느 배치로든 두 번 안에 간다.

ABC 에서 출발해 동작을 차례로 한 결과로 배치를 적으면, 배치는 [대칭군](symmetric-groups.md) $S_3$ 의 원소이고 동작을 한 번 더 하는 것은 그 원소의 오른쪽에 $s$ 나 $r$ 을 곱하는 것이다. 그림은 $S_3$ 과 원소 $s$, $r$, $r^{-1}$ 로 만든 Cayley 그래프다.

# 정의

## Cayley 그래프

$G$ 가 [군](groups.md)이고 $S\subseteq G$ 가 항등원 $e$ 를 포함하지 않으며 $S^{-1}=S$ 를 만족한다고 하자. $G$ 와 $S$ 의 Cayley 그래프 $\mathrm{Cay}(G,S)$ 는 정점 집합이 $G$ 이고, $g\in G$ 와 $s\in S$ 마다 $g$ 와 $gs$ 를 변으로 이은 [그래프](graphs.md)다.

$S^{-1}=S$ 이므로 $g$ 와 $gs$ 를 잇는 변은 $gs$ 와 $(gs)s^{-1}$ 을 잇는 변과 같고, 변에 방향이 없다. 직관 절에서는 $G=S_3$, $S=\lbrace s,r,r^{-1}\rbrace$ 이고, $s^{-1}=s$ 다.

## 낱말 거리

$S$ 가 $G$ 를 생성하면, $g$ 와 $h$ 사이의 **낱말 거리(word metric)** $d_S(g,h)$ 는 $g^{-1}h$ 를 $S$ 의 원소의 곱으로 쓰는 가장 짧은 표현의 길이다. 이것은 $\mathrm{Cay}(G,S)$ 에서 $g$ 와 $h$ 를 잇는 가장 짧은 경로의 변의 개수와 같다.

직관 절에서 ABC 는 $e$, CBA 는 $rs$ 이고 $d_S(e,rs)=2$ 다.

# 성질

## 연결성과 정칙성

$\mathrm{Cay}(G,S)$ 가 연결인 것은 $S$ 가 $G$ 를 생성하는 것과 동치다. $e$ 에서 $g$ 로 가는 경로 $e,s_1,s_1s_2,\dots$ 의 마지막 점이 $g=s_1s_2\cdots s_k$ 이기 때문이다.

모든 정점의 차수는 $\vert S\vert$ 다. $g$ 의 이웃은 $s\in S$ 마다 하나씩인 $gs$ 이고 $s$ 가 다르면 $gs$ 도 다르다. 직관 절의 그래프는 모든 점의 차수가 $3$ 이다.

## 정점 추이성

$h\in G$ 를 왼쪽에 곱하는 사상 $g\mapsto hg$ 는 변 $\lbrace g,gs\rbrace$ 를 변 $\lbrace hg,hgs\rbrace$ 로 보내므로 그래프의 자기동형사상이다. $h=g'g^{-1}$ 으로 두면 $g$ 가 $g'$ 으로 가므로, 자기동형사상군이 정점 위에 추이적으로 작용한다. 이런 그래프를 **정점 추이 그래프(vertex-transitive graph)** 라 한다.

직관 절에서 왼쪽 곱은 카드의 이름을 바꾸는 것이다. A 와 B 의 이름을 맞바꾸면 ABC 는 BAC 로, BCA 는 ACB 로 가고, 바깥 삼각형과 안쪽 삼각형이 위치를 바꾼다.

## Sabidussi 정리

연결 그래프 $X$ 가 어떤 군의 Cayley 그래프인 것은 자기동형사상군 $\mathrm{Aut}(X)$ 에 정점 위에 정칙으로, 곧 추이적이고 항등원이 아닌 원소는 고정점이 없게 작용하는 부분군이 있는 것과 동치다[^1]. 이를 **Sabidussi 정리(Sabidussi's theorem)** 라 한다. 정칙 부분군 $H$ 가 있으면 한 정점 $x_0$ 을 골라 $h\mapsto hx_0$ 으로 $H$ 와 정점을 대응시키고, $x_0$ 의 이웃에 대응하는 원소들을 $S$ 로 둔다.

정점 추이 그래프가 모두 Cayley 그래프인 것은 아니다. [Petersen 그래프](petersen-graph.md)는 정점 추이이지만 어떤 군의 Cayley 그래프도 아니다[^1].

## 아벨 군의 Cayley 그래프의 고윳값

$G$ 가 유한 아벨 군이면 인접행렬의 고유벡터를 군에서 바로 얻는다. 준동형 $\chi:G\to\mathbb C^\times$ 를 $G$ 의 **지표(character)** 라 한다. 인접행렬 $A$ 를 곱한 $(Af)(g)$ 는 $f(gs)$ 를 모든 $s\in S$ 에 걸쳐 더한 값이므로 다음 등식이 성립한다.

$$
(A\chi)(g)=\sum\chi(g)\chi(s)=\Big(\sum\chi(s)\Big)\chi(g)
$$

두 합은 모두 $s\in S$ 에 걸친다. 곧 지표 $\chi$ 는 $\chi(s)$ 를 모든 $s\in S$ 에 걸쳐 더한 값을 고윳값으로 갖는 고유벡터다. 유한 아벨 군의 지표는 $\vert G\vert$ 개이고 서로 직교하므로[^3], 이것이 고윳값 전부다.

[초입방체 그래프](hypercube-graphs.md) $Q_n$ 은 $G=(\mathbb Z/2)^n$ 과 표준 단위 벡터 $n$ 개의 Cayley 그래프다. 지표는 $\chi_u(x)=(-1)^{u\cdot x}$ 이고 고윳값은 $u$ 의 $1$ 이 $i$ 개일 때 $n-2i$ 다.

[Shrikhande 그래프](shrikhande-graph.md)는 $G=\mathbb Z/4\times\mathbb Z/4$ 와 $S=\lbrace\pm(1,0),\pm(0,1),\pm(1,1)\rbrace$ 의 Cayley 그래프다. 지표 $\chi_{(a,b)}(x,y)=i^{ax+by}$ 의 고윳값은 다음 값이다.

$$
\lambda_{(a,b)}=2\cos\frac{\pi a}{2}+2\cos\frac{\pi b}{2}+2\cos\frac{\pi(a+b)}{2}
$$

$(a,b)=(0,0)$ 에서 $6$, $(1,0)$, $(3,0)$, $(0,1)$, $(0,3)$, $(1,3)$, $(3,1)$ 의 여섯에서 $2$, 나머지 아홉에서 $-2$ 다.

## 생성집합의 교체

$S$ 와 $S'$ 이 둘 다 $G$ 를 생성하는 유한집합이면, $S$ 의 원소마다 $S'$ 에 대한 낱말 길이의 최댓값을 $C$ 로 두어 모든 $g,h$ 에서 $d_{S'}(g,h)\le C\thinspace d_S(g,h)$ 다. $S$ 로 쓴 가장 짧은 표현의 글자마다 $S'$ 으로 쓴 길이 $C$ 이하의 표현을 넣으면 된다. 반대쪽 부등식도 같은 방법으로 나오므로, 두 낱말 거리는 서로 상수배 안에 있다. [쌍곡군](hyperbolic-groups.md)의 정의가 생성집합에 의존하지 않는 것이 이 부등식에서 출발한다.

# 활용

- 쌍곡군. 쌍곡군은 Cayley 그래프의 측지삼각형이 얇은 유한생성군으로 정의된다.
- 초입방체. 초입방체 그래프 $Q_n$ 은 $(\mathbb Z/2)^n$ 과 표준 단위 벡터 $n$ 개로 만든 Cayley 그래프이고, 지표로 고윳값과 중복도 $\binom ni$ 가 나온다.
- [Expander 그래프](expander-graphs.md). Expander 그래프의 명시적 구성 가운데 Lubotzky–Phillips–Sarnak 의 [Ramanujan 그래프](ramanujan-graphs.md)는 유한체 위의 행렬군의 Cayley 그래프다.
- 퍼즐의 최소 수. 퍼즐의 배치가 군을 이루면 최소 수는 Cayley 그래프의 거리이고, 모든 배치를 푸는 데 필요한 수는 그래프의 지름이다. Rubik 큐브는 면을 $90^\circ$ 나 $180^\circ$ 돌리는 것을 한 수로 셀 때 지름이 $20$ 이다[^2].

[^1]: C. Godsil, G. Royle, *Algebraic Graph Theory*, Springer, 2001, 3 장.

[^2]: T. Rokicki, H. Kociemba, M. Davidson, J. Dethridge, "The diameter of the Rubik's Cube group is twenty", *SIAM Journal on Discrete Mathematics* 27 (2013), 1082–1105.

[^3]: L. Babai, "Spectra of Cayley graphs", *Journal of Combinatorial Theory, Series B* 27 (1979), 180–189.

# 연관 문서

## 선수지식

- [군](groups.md)
- [그래프](graphs.md)

## 더 알아보기

- [Ramanujan 그래프의 명시적 구성](ramanujan-graphs.md)
- [쌍곡군](hyperbolic-groups.md)
- [군의 증가](growth-of-groups.md)
- [팬케이크 정렬](pancake-sorting.md)

#group_theory #graph_theory #combinatorics
