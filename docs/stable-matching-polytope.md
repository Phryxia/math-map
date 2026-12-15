# 안정 매칭 다면체

# 개요

**안정 매칭 다면체(stable matching polytope)** 는 [안정 매칭](stable-matching.md)들을 $0$ 과 $1$ 로 된 행렬로 적고 그 행렬들의 가중 평균을 모두 모은 볼록 다면체다. 짝을 정하는 대신 각 쌍이 짝이 될 확률을 정하는 추첨을 만들 때, 그 확률 행렬이 안정 매칭들만 섞어서 나올 수 있는지가 문제가 된다.

이 다면체는 쌍마다 차단 쌍이 생기지 않는다는 일차부등식 하나씩으로 적히고, 그래서 [선형계획법](linear-programming.md)으로 가장 좋은 안정 매칭을 찾을 수 있다.

# 직관

남자 $A,B,C$ 와 여자 $X,Y,Z$ 의 선호를 다음 표로 준다.

| 사람 | 선호 순서 | 사람 | 선호 순서 |
| ---- | --------- | ---- | --------- |
| $A$  | $X,Y,Z$   | $X$  | $B,C,A$   |
| $B$  | $Y,Z,X$   | $Y$  | $C,A,B$   |
| $C$  | $Z,X,Y$   | $Z$  | $A,B,C$   |

이 선호의 안정 매칭은 [안정 매칭의 회전](stable-matching-rotations.md) 문서의 세 매칭 $\lbrace (A,X),(B,Y),(C,Z)\rbrace$ 와 $\lbrace (A,Y),(B,Z),(C,X)\rbrace$ 와 $\lbrace (A,Z),(B,X),(C,Y)\rbrace$ 다. 이 셋을 확률 $1/2$, $1/3$, $1/6$ 으로 추첨하면 행을 $A,B,C$, 열을 $X,Y,Z$ 로 둔 확률 행렬은 다음 식으로 나온다.

$$
x=\frac16\begin{pmatrix}3&2&1\cr 1&3&2\cr 2&1&3\end{pmatrix}
$$

[Birkhoff–von Neumann 정리](birkhoff-von-neumann-theorem.md)는 이 행렬이 순열행렬들의 가중 평균이라는 것만 말하고, 섞인 매칭이 안정인지는 말하지 않는다. 매칭 $\lbrace (A,X),(B,Z),(C,Y)\rbrace$ 에서는 $C$ 가 $Y$ 보다 $X$ 를, $X$ 가 $A$ 보다 $C$ 를 좋아해 $(C,X)$ 가 차단 쌍이다.

아래 그림의 굵은 선이 이 매칭이고, 빨간 점선이 차단 쌍 $(C,X)$ 다.

![남자 세 명과 여자 세 명의 매칭 하나와 그 차단 쌍을 그린 그림](figures/stable-matching-polytope-blocking-pair.svg)

$(C,X)$ 가 차단 쌍이 아니라는 것은 $C$ 가 $X$ 나 $X$ 보다 좋아하는 $Z$ 와 짝이거나, $X$ 가 $C$ 보다 좋아하는 $B$ 와 짝이라는 것이다. 이것을 행렬의 성분으로 적으면 $x_{CX}+x_{CZ}+x_{BX}\ge1$ 이다. 위 행렬에서 이 합은 $2/6+3/6+1/6=1$ 이고, 매칭 $\lbrace (A,X),(B,Z),(C,Y)\rbrace$ 에서는 $0$ 이다.

# 정의

## 다면체

남자의 집합 $M$ 과 여자의 집합 $W$ 가 크기 $n$ 이고 모두 완전한 선호 순서를 가진다. 매칭 $\mu$ 의 **결합 벡터(incidence vector)** $\chi^\mu\in\mathbb R^{M\times W}$ 는 $\mu(m)=w$ 이면 $1$, 아니면 $0$ 인 성분 $\chi^\mu_{mw}$ 를 갖는다. 안정 매칭 전체의 결합 벡터의 볼록 껍질을 안정 매칭 다면체라 하고 $\mathrm{SM}$ 으로 쓴다.

직관 절의 행렬 $x$ 는 세 안정 매칭의 결합 벡터를 $1/2$, $1/3$, $1/6$ 으로 섞은 것이므로 $\mathrm{SM}$ 의 원소다.

## 안정성 부등식

$w'\gt_mw$ 는 $m$ 이 $w$ 보다 $w'$ 을 좋아한다는 뜻이다. 쌍 $(m,w)$ 마다 다음 부등식을 **안정성 부등식(stability constraint)** 이라 한다.

$$
x_{mw}+\sum_{w'\gt_mw}x_{mw'}+\sum_{m'\gt_wm}x_{m'w}\ge1
$$

$x$ 가 매칭의 결합 벡터이면 이 부등식은 $(m,w)$ 가 차단 쌍이 아니라는 것과 동치다. 직관 절의 부등식은 $(m,w)=(C,X)$ 의 경우다.

# 성질

## Vande Vate 정리

Vande Vate 는 $\mathrm{SM}$ 이 성분이 모두 $0$ 이상이고, 행의 합과 열의 합이 모두 $1$ 이고, 모든 쌍의 안정성 부등식을 만족하는 $x$ 전체와 같음을 보였다[^1].

이것을 **Vande Vate 정리(Vande Vate's theorem)** 라 한다. 행과 열의 조건만 두면 Birkhoff–von Neumann 정리의 이중 확률 행렬의 다면체이고, 안정성 부등식이 불안정한 매칭의 꼭짓점을 잘라 낸다.

선호 목록이 불완전하고 두 집단의 크기가 다를 때는 행과 열의 합을 $1$ 이하로 바꾸고 서로의 목록에 든 쌍만 변수로 두면 같은 결론이 성립한다. 이것은 Rothblum 이 보였다[^2].

## 문턱으로 만드는 안정 매칭

Teo 와 Sethuraman 은 $x$ 가 위 조건을 만족할 때 다음 방법으로 고른 결과가 안정 매칭임을 보였다[^3]. 각 남자 $m$ 의 짝 후보를 $m$ 이 좋아하는 순서로 $[0,1)$ 의 구간에 길이 $x_{mw}$ 씩 늘어놓고, 같은 문턱 $\theta$ 에서 남자마다 그 위치의 여자를 고른다.

$\theta$ 를 $[0,1)$ 에서 고르게 뽑으면 $m$ 이 $w$ 를 받을 확률이 $x_{mw}$ 이므로, $x$ 가 안정 매칭들의 가중 평균으로 적히고 Vande Vate 정리가 나온다. 직관 절의 행렬에서 $\theta\in\lbrack0,1/2)$ 이면 모든 남자가 첫째 선택을, $\lbrack1/2,5/6)$ 이면 둘째 선택을, $\lbrack5/6,1)$ 이면 셋째 선택을 받아 세 안정 매칭이 나온다.

# 활용

- 최적 안정 매칭. 쌍마다 비용을 주고 비용 합이 가장 작은 안정 매칭을 찾는 문제는 Vande Vate 정리로 선형계획 문제가 되므로 다항시간에 풀 수 있다. 짝의 순위 합을 비용으로 두면 공평한 안정 매칭이고, 안정 매칭의 회전 문서는 같은 문제를 최소 절단으로 푼다[^1].
- 중앙 안정 매칭. 안정 매칭이 홀수 $k$ 개 있을 때 각 남자에게 그가 받는 $k$ 개의 짝 가운데 순위로 가운데 것을 주면 다시 안정 매칭이다. 문턱 구성에서 $\theta$ 를 가운데에 둔 것이 이 매칭이다[^3].
- 무작위 배정. 수련의 배정과 학교 배정에서 안정성을 지키는 추첨은 $\mathrm{SM}$ 의 점으로 적히고, 확률 행렬을 먼저 정한 뒤 문턱 구성으로 실제 배정을 뽑는다.

[^1]: J. H. Vande Vate, "Linear programming brings marital bliss", Operations Research Letters 8 (1989), 147–153.
[^2]: U. G. Rothblum, "Characterization of stable matchings as extreme points of a polytope", Mathematical Programming 54 (1992), 57–67.
[^3]: C.-P. Teo, J. Sethuraman, "The geometry of fractional stable matchings and its applications", Mathematics of Operations Research 23 (1998), 874–891.

# 연관 문서

## 선수지식

- [안정 매칭](stable-matching.md)
- [Birkhoff–von Neumann 정리](birkhoff-von-neumann-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#graph_theory #optimization #combinatorics #algorithms
