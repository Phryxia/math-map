# Myerson 값

# 개요

**Myerson 값(Myerson value)** 은 서로 연결된 참가자끼리만 협력할 수 있는 협력 게임에서, 연결 관계를 반영해 나눈 [Shapley 값](shapley-value.md)이다. 길 하나를 따라 마을 $1$, $2$, $3$ 이 이 순서로 놓여 있고, 아무 두 마을이 손을 잡으면 $1$ 을 번다. 마을 $1$ 과 $3$ 사이에는 길이 없어 둘만으로는 손을 잡을 수 없는데, Shapley 값은 이 사정을 보지 않고 셋에게 똑같이 $1/3$ 씩 준다.

Myerson 값은 각 연합이 그래프에서 이어진 조각끼리만 벌 수 있다고 게임을 고친 뒤 Shapley 값을 계산한다.

# 직관

세 마을의 게임은 두 마을 이상인 연합에서 $v(S)=1$ 이고 나머지에서 $0$ 이다. 길이 마을 $1$ 과 $2$ 사이, 마을 $2$ 와 $3$ 사이에만 있으므로 마을 $1$ 과 $3$ 의 연합은 실제로 둘로 쪼개져 $0+0=0$ 을 번다. 이것만 고친 게임에서 $\lbrace 1,2\rbrace$, $\lbrace 2,3\rbrace$, $\lbrace 1,2,3\rbrace$ 은 $1$ 이고 나머지는 $0$ 이다.

여섯 가지 도착 순서에서 마을 $2$ 가 늘린 가치를 센다. $1,2,3$ 과 $3,2,1$ 에서는 둘째로 와서 $1$ 을 늘리고, $1,3,2$ 와 $3,1,2$ 에서는 마지막에 와서 $0$ 을 $1$ 로 바꾼다. $2$ 가 처음에 오는 두 순서에서는 $0$ 이다.

평균은 $4/6=2/3$ 이고, 마을 $1$ 과 $3$ 은 남은 $1/3$ 을 반씩 받는다. 배분은 $(1/6,2/3,1/6)$ 이다.

마을 $1$ 과 $2$ 사이의 길이 끊기면 마을 $1$ 은 아무와도 손을 잡지 못해 $0$ 을 받고, $2$ 와 $3$ 은 $1/2$ 씩 받는다. 길 하나가 끊길 때 마을 $1$ 은 $1/6$ 을, 마을 $2$ 는 $2/3-1/2=1/6$ 을 잃는다. 끊긴 길의 두 끝이 같은 만큼 잃는다.

# 정의

Shapley 값 문서의 협력 게임 $(N,v)$ 과 $N$ 위의 그래프 $g$ 를 둔다. $g$ 의 간선을 연결(link)이라 하고 $ij\in g$ 로 쓴다. 연합 $S$ 의 정점과 그 사이의 연결만 남긴 그래프의 연결 성분 전체를 $S/g$ 로 쓴다.

## 그래프로 제한한 게임

다음 게임을 $g$ 로 **제한한 게임(graph-restricted game)** 이라 한다.

$$
v^g(S)=\sum_{C\in S/g}v(C)
$$

연합은 그래프에서 이어진 조각마다 따로 벌고 그 합을 얻는다. 직관 절에서 $\lbrace 1,3\rbrace/g=\lbrace\lbrace 1\rbrace,\lbrace 3\rbrace\rbrace$ 이어서 $v^g(\lbrace 1,3\rbrace)=0$ 이다.

## Myerson 값

참가자 $i$ 의 **Myerson 값** 은 제한한 게임의 Shapley 값이다[^1].

$$
\mu_i(v,g)=\varphi_i(v^g)
$$

$g$ 가 완전그래프이면 $v^g=v$ 여서 Shapley 값과 같고, $g$ 에 연결이 없으면 $\mu_i=v(\lbrace i\rbrace)$ 다. 직관 절의 길에서 $\mu=(1/6,2/3,1/6)$ 이다.

# 성질

## 두 공리에 의한 특징

그래프 $g$ 마다 배분 $\psi(g)\in\mathbb R^N$ 을 주는 규칙에서 다음 두 조건을 본다.

- 성분 효율성(component efficiency). $g$ 의 모든 연결 성분 $C$ 에서 $\sum_{i\in C}\psi_i(g)=v(C)$.
- 공정성(fairness). 모든 $ij\in g$ 에서 $\psi_i(g)-\psi_i(g-ij)=\psi_j(g)-\psi_j(g-ij)$.

정리(Myerson)[^1]. 두 조건을 만족하는 규칙은 Myerson 값 하나뿐이다.

Myerson 값이 공정한 것은 $w=v^g-v^{g-ij}$ 에서 나온다. 연결 $ij$ 가 결과를 바꾸는 연합은 $i$ 와 $j$ 를 모두 포함하므로, $i,j$ 를 포함하지 않는 $S$ 에서 $w(S\cup\lbrace i\rbrace)=0=w(S\cup\lbrace j\rbrace)$ 이다. 그래서 $i$ 와 $j$ 는 $w$ 에서 대칭이고, Shapley 값의 대칭성과 가법성에서 $\varphi_i(w)=\varphi_j(w)$ 가 나온다. 성분 효율성은 $v^g$ 가 성분마다의 게임의 합이고 각 게임에서 성분 밖의 참가자가 무임 참가자인 데서 나온다.

유일성은 연결 수에 대한 귀납법이다. 연결이 없으면 성분 효율성이 값을 정한다. 연결이 있으면 공정성이 성분 안에서 연결된 두 참가자의 값의 차를 연결이 하나 적은 그래프의 값으로 정하므로, 성분 안의 값은 상수 하나만 남기고 정해지고 성분 효율성이 그 상수를 정한다.

## 연결의 안정성

서로소인 모든 $S,T$ 에서 $v(S\cup T)\ge v(S)+v(T)$ 이면 $v$ 를 우가법적(superadditive)이라 한다. $v$ 가 우가법적이면 연결을 더해도 두 끝의 Myerson 값이 줄지 않는다[^1]. 곧 모든 $ij\in g$ 에서 다음이 성립한다.

$$
\mu_i(v,g)\ge\mu_i(v,g-ij)
$$

$w=v^g-v^{g-ij}$ 로 둔다. 연결 $ij$ 는 $i$ 와 $j$ 를 모두 포함하는 연합에서만 값을 바꾸므로 나머지 연합에서 $w$ 는 $0$ 이다. $i$ 와 $j$ 를 모두 포함하는 연합에서 $w$ 는 $g-ij$ 의 두 조각을 합친 값과 따로 번 값의 차이어서 우가법성으로 $0$ 이상이다. $i$ 를 포함하지 않는 $S$ 에서 $w(S)=0$ 이므로 $i$ 가 늘린 가치는 $w(S\cup\lbrace i\rbrace)$ 이고 모두 $0$ 이상이어서 $\varphi_i(w)\ge 0$ 이다. 직관 절에서 마을 $1$ 은 마을 $2$ 로 가는 길 덕분에 $0$ 에서 $1/6$ 으로 올랐다.

# 활용

- 망 형성. 참가자가 연결을 맺거나 끊어 그래프를 고르는 모형에서 각 그래프의 배분 규칙으로 Myerson 값을 쓴다. Jackson 과 Wolinsky 는 연결의 두 끝이 모두 원하면 맺고 한쪽이 원하지 않으면 끊는 [쌍 안정성](pairwise-stability.md)을 정의하고, 효율적인 그래프와 안정한 그래프가 어긋나는 예를 보였다[^2].
- 통신 제약이 있는 비용 분담. 송유관이나 전력망처럼 이어진 시설만 함께 쓸 수 있는 경우에 이어진 조각마다의 비용으로 게임을 고친 뒤 나눈다.
- [Banzhaf 지수](banzhaf-index.md)와 [Nucleolus](nucleolus.md)도 $v^g$ 에 적용할 수 있다. 그 가운데 공정성 공리로 유일하게 정해지는 것은 Shapley 값을 쓴 Myerson 값이다.

[^1]: R. B. Myerson, "Graphs and cooperation in games", Mathematics of Operations Research 2 (1977), 225–229, https://doi.org/10.1287/moor.2.3.225
[^2]: M. O. Jackson, A. Wolinsky, "A strategic model of social and economic networks", Journal of Economic Theory 71 (1996), 44–74, https://doi.org/10.1006/jeth.1996.0108

# 연관 문서

## 선수지식

- [Shapley 값](shapley-value.md)

## 더 알아보기

- [위치 값](position-value.md)
- [쌍 안정성](pairwise-stability.md)

#optimization #combinatorics #graph_theory
