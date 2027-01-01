# Gaifman 국소성 정리

# 개요

**Gaifman 국소성 정리(Gaifman's locality theorem)** 는 1차 문장이 원소마다 가까운 주변만 보는 성질들의 조합으로 적힌다는 정리다. 정점 여덟 개의 원 하나와 정점 네 개의 원 둘은 하나가 연결되어 있고 하나는 아니지만, 어느 정점에서 보아도 바로 옆 정점 둘만 보인다. 이 정리는 1차 문장이 볼 수 있는 거리를 한정사 깊이로 묶어, 주변 모양이 같은 두 구조를 그 문장이 가르지 못함을 보이고 연결성 같은 성질이 [1차 논리](first-order-logic.md)로 적히지 않음을 증명한다.

# 직관

그래프가 연결되어 있다는 성질을 1차 문장으로 적으려 한다. 간선 관계를 $E$ 로 쓰면, 두 정점 사이에 길이 $1$ 이하의 경로가 있다는 것은 $x=y\vee Exy$ 이고, 길이 $2$ 이하는 $\exists z$ 를 하나 더 써서 적는다. 길이 $d$ 이하의 경로는 한정사 $d-1$ 개로 적히지만, 연결성은 모든 길이를 한꺼번에 말해야 하므로 한정사 개수가 고정된 문장 하나로는 적히지 않을 것으로 보인다.

이것을 확인하려면 연결된 그래프와 연결되지 않은 그래프 가운데 한정사가 $k$ 개인 문장이 가르지 못하는 쌍을 찾으면 된다. [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md)이 원소 개수의 홀짝에 대해 한 일을 연결성에 대해 하는 것이다. 정점 $2m$ 개의 원 $C_{2m}$ 과 정점 $m$ 개의 원 둘을 나란히 놓은 $C_m\sqcup C_m$ 을 쓴다.

아래 그림은 $m=4$ 인 경우다. 왼쪽 원의 정점 $a$ 와 오른쪽 원의 정점 $b$ 에서 간선 하나로 닿는 정점을 표시했고, 둘 다 정점 세 개가 일렬로 이어진 모양이다.

![정점 여덟 개의 원 하나와 정점 네 개의 원 둘, 각 그래프에서 한 정점과 그 이웃 둘을 빨간 선으로 표시한 그림](figures/gaifman-locality-theorem-cycles.svg)

$m$ 이 크면 거리 $r$ 안의 정점도 양쪽 모두 정점 $2r+1$ 개의 경로다. 두 그래프의 정점 수가 $2m$ 으로 같으므로 정점을 하나씩 짝지으면 짝마다 주변 모양이 같다. 성질 절의 Hanf 국소성은 이런 짝이 있으면 $r$ 에 맞는 한정사 깊이까지의 문장이 두 그래프를 가르지 못한다고 말한다.

# 정의

## Gaifman 그래프와 거리

관계 구조 $\mathcal A$ 의 **Gaifman 그래프(Gaifman graph)** 는 $\mathcal A$ 의 원소를 정점으로 하고, 서로 다른 두 원소가 어느 관계의 한 순서쌍에 함께 나타나면 간선으로 잇는 그래프다. 두 원소의 **거리(distance)** $d(a,b)$ 는 이 그래프에서의 최단 경로의 길이이고, 경로가 없으면 $\infty$ 다. 그래프 $(V,E)$ 의 Gaifman 그래프는 그 그래프 자신이고, 직관 절의 거리는 원을 따라 센 간선의 개수다.

그래프에서 $d(x,y)\le r$ 은 직관 절의 경로 논리식이므로 각 $r$ 마다 1차 논리식으로 적힌다. 관계의 항수가 큰 구조에서도 순서쌍의 나머지 성분을 존재 한정사로 고르면 같다. $d(x,y)\gt r$ 은 그 부정이다.

## 근방

원소 $a$ 의 **반지름 $r$ 근방(r-neighborhood)** $N_r(a)$ 는 거리가 $r$ 이하인 원소들의 집합 $B_r(a)=\lbrace b : d(a,b)\le r\rbrace$ 위에 $\mathcal A$ 의 관계를 제한하고 $a$ 를 표시한 구조다. 직관 절에서 $C_{2m}$ 의 $N_r(a)$ 와 $C_m\sqcup C_m$ 의 $N_r(b)$ 는 $2r+1\lt m$ 일 때 둘 다 가운데 정점이 표시된 경로다. $2r+1\ge m$ 이면 $C_m$ 쪽 근방은 원 전체가 되어 모양이 달라진다.

## 국소 논리식

논리식 $\psi(x)$ 의 모든 한정사가 $x$ 에서 거리 $r$ 안의 원소만 고르면, 곧 $\exists y$ 가 모두 $\exists y\thinspace(d(x,y)\le r\wedge\cdots)$ 꼴이면 $\psi$ 를 **$r$ 국소 논리식(r-local formula)** 이라 하고 $\psi^{(r)}(x)$ 로 쓴다. $\psi^{(r)}(a)$ 의 참 거짓은 $N_r(a)$ 만으로 정해진다.

**기본 국소 문장(basic local sentence)** 은 다음 꼴의 문장이다.

$$
\exists x_1\cdots\exists x_s\thinspace\Bigl(\bigwedge_{1\le i\lt j\le s}d(x_i,x_j)\gt 2r\wedge\bigwedge_{i=1}^{s}\psi^{(r)}(x_i)\Bigr)
$$

서로 거리가 $2r$ 보다 먼 원소가 $s$ 개 있고 각 원소의 근방이 $\psi^{(r)}$ 를 만족한다는 뜻이다. 직관 절의 두 그래프에서 "가운데가 표시된 경로" 를 기술하는 $\psi^{(r)}$ 로 만든 기본 국소 문장은 $r$ 과 $s$ 를 고정하고 $m\ge s(2r+1)$ 이면 둘 다에서 참이다. $m$ 이 작으면 $s$ 가 두 그래프를 가를 수 있다. $r=1$, $m=5$ 이면 서로 거리가 $2$ 보다 먼 정점을 $C_{10}$ 에서는 셋, $C_5\sqcup C_5$ 에서는 둘까지 고를 수 있다.

# 성질

## Gaifman 정리

관계 언어에서 모든 1차 문장은 기본 국소 문장들의 Boole 조합과 동치다.[^1] 쓰이는 반지름은 문장의 한정사 깊이에만 의존하는 값으로 잡을 수 있다.

증명은 논리식의 구성에 대한 귀납이고, 자유 변수가 있는 논리식에 대해 더 강한 진술을 세운다. $\varphi(\bar x)$ 는 $\bar x$ 주변의 국소 논리식과 기본 국소 문장들의 Boole 조합과 동치다. 어려운 단계는 $\exists y$ 이고, $y$ 가 $\bar x$ 에 가까운 경우는 $\bar x$ 주변의 국소 논리식으로, 먼 경우는 $y$ 주변의 성질과 $\bar x$ 주변의 성질이 분리되므로 기본 국소 문장으로 바꾼다.

## Hanf 국소성

두 구조 $\mathcal A$, $\mathcal B$ 사이에 전단사 $f$ 가 있어 모든 원소 $a$ 에서 $N_r(a)\cong N_r(f(a))$ 이고, $r\ge(3^k-1)/2$ 이면 두 구조는 한정사 깊이 $k$ 이하의 모든 문장에서 참 거짓이 같다.

증명은 $k$ 판 Ehrenfeucht–Fraïssé 게임이다. Duplicator 는 $i$ 판까지 고른 원소들 주변의 반지름 $(3^{k-i}-1)/2$ 근방의 합집합이 양쪽에서 동형이도록 답한다. Spoiler 가 고른 원소에 가까운 원소를 고르면 그 동형으로 답하고, 먼 원소를 고르면 전단사 $f$ 가 주는 같은 모양의 원소 가운데 고른 원소들에서 먼 것으로 답한다. $r_i=(3^{k-i}-1)/2$ 로 두면 $r_i=3r_{i+1}+1$ 이다. 새 원소가 고른 원소에서 $2r_{i+1}+1$ 이내이면 그 $r_{i+1}$ 근방이 옛 $r_i$ 근방 안에 들어가 동형으로 옮겨지고, 더 멀면 새 근방이 옛 $r_{i+1}$ 근방과 겹치지도 간선으로 이어지지도 않는다.

## 연결성

연결된 그래프 전체는 1차 문장으로 적히지 않는다. 한정사 깊이가 $k$ 인 문장이 있다고 하고 $r=(3^k-1)/2$, $m\gt 2r+1$ 로 잡는다. $C_{2m}$ 과 $C_m\sqcup C_m$ 은 정점 수가 같고 모든 정점의 $N_r$ 이 가운데가 표시된 경로이므로 아무 전단사나 Hanf 국소성의 조건을 만족한다. 그 문장은 두 그래프에서 참 거짓이 같아야 하는데 $C_{2m}$ 만 연결되어 있으므로 모순이다.

같은 논법으로 그래프에 원이 없다는 성질, 두 지정된 정점 사이에 경로가 있다는 성질도 1차 문장으로 적히지 않는다.

# 활용

- 유한 모형론(finite model theory)의 표현력 증명. 근방의 모양만 비교하면 되므로, 구조마다 게임의 전략을 새로 짜지 않고 1차 문장으로 적히지 않는 성질을 보인다. 관계 대수(relational algebra)의 질의가 그래프의 도달 가능성을 계산하지 못한다는 것이 이것으로 증명된다.
- 단항 존재 2차 논리의 분리. [Fagin 정리](fagin-theorem.md)의 존재 2차 문장에서 고르는 관계를 단항으로 제한한 논리에서, 그래프가 연결되지 않았다는 성질은 적히지만 연결되었다는 성질은 적히지 않는다. Fagin, Stockmeyer, Vardi 는 Hanf 의 기법과 단항 2차 논리의 Ehrenfeucht–Fraïssé 게임으로 이 분리의 간단한 증명을 주었다.[^2]
- 1차 문장의 판정 알고리즘. 정점의 차수가 상수 $\Delta$ 이하인 구조에서는 반지름 $r$ 근방의 모양이 유한 가지이므로, 원소마다 근방의 모양을 세면 고정된 1차 문장의 참 거짓이 구조의 크기에 선형인 시간에 정해진다([Seese 정리](seese-theorem.md)).[^3]

[^1]: H. Gaifman, "On local and non-local properties", in J. Stern (ed.), *Proceedings of the Herbrand Symposium, Logic Colloquium '81*, North-Holland (1982), 105–135, DOI 10.1016/S0049-237X(08)71879-2.

[^2]: R. Fagin, L. J. Stockmeyer, M. Y. Vardi, "On monadic NP vs monadic co-NP", Information and Computation 120 (1995), 78–92, DOI 10.1006/inco.1995.1100.

[^3]: D. Seese, "Linear time computable problems and first-order descriptions", Mathematical Structures in Computer Science 6 (1996), 505–526, DOI 10.1017/S0960129500070079.

# 연관 문서

## 선수지식

- [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md)

## 더 알아보기

- [Seese 정리](seese-theorem.md)

#logic #foundations #computation #graph_theory
