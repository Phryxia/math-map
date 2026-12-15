# 유향 matroid

# 개요

**유향 matroid(oriented matroid)** 는 점이나 벡터의 배치에서 좌표를 버리고, 세 점이 시계 방향으로 도는지 반시계 방향으로 도는지 같은 부호만 남긴 조합적 구조다. 평면의 네 점 가운데 넷째 점이 앞의 세 점이 이루는 삼각형 안에 있는지는 좌표를 조금 흔들어도 바뀌지 않는다. 이런 물음의 답이 좌표가 아니라 부호에서만 정해진다면, 부호의 모임만으로 배치를 다룰 수 있다.

유향 matroid 는 그 부호들이 지켜야 할 규칙을 공리로 세우고, 어떤 부호의 모임이 실제 점의 배치에서 나오는지를 묻는다.

# 직관

평면의 네 점 $p_1=(0,0)$, $p_2=(2,0)$, $p_3=(0,2)$, $p_4=(1/2,1/2)$ 를 본다. 세 점 $p_i$, $p_j$, $p_k$ 가 반시계 방향으로 돌면 $+$, 시계 방향이면 $-$, 한 직선 위에 있으면 $0$ 을 적는다. 이 부호는 두 벡터 $p_j-p_i$, $p_k-p_i$ 를 열로 둔 $2\times 2$ [행렬식](determinants.md)의 부호다.

$(1,2,3)$ 은 행렬식이 $4$ 라서 $+$, $(1,2,4)$ 는 $1$ 이라서 $+$, $(2,3,4)$ 는 $2$ 라서 $+$, $(3,1,4)$ 는 $1$ 이라서 $+$ 다. $p_4$ 가 삼각형 $p_1p_2p_3$ 안에 있는 것은 $(1,2,4)$, $(2,3,4)$, $(3,1,4)$ 의 부호가 모두 $(1,2,3)$ 의 부호와 같은 것과 동치다.

$p_4$ 를 조금 움직여도 어느 직선 $p_ip_j$ 를 넘지 않는 한 부호는 그대로다. 그래서 "안에 있는가" 는 좌표가 아니라 부호 네 개로 정해진다. 부호를 아무렇게나 적으면 점의 배치가 나오지 않으므로, 부호가 지켜야 할 규칙이 무엇인지가 남는다.

# 정의

## 부호 함수

$E$ 를 유한 집합, $r$ 을 양의 정수라 하자. 함수 $\chi\colon E^r\to\lbrace -,0,+\rbrace$ 가 다음을 만족하면 $\chi$ 를 계수 $r$ 인 **부호 함수(chirotope)** 라 하고, $\pm\chi$ 의 쌍을 **유향 matroid** 라 한다[^1].

- $\chi$ 는 항상 $0$ 인 함수가 아니고 교대적이다. 두 인자를 맞바꾸면 부호가 바뀌고, 같은 인자가 두 번 나오면 $0$ 이다.
- $\chi(b_1,\dots,b_r)\ne 0$ 인 집합 $\lbrace b_1,\dots,b_r\rbrace$ 들이 $E$ 위의 [Matroid](matroids.md)의 기저 전체다.
- 세 항 Grassmann–Plücker 조건(three-term Grassmann–Plücker condition). $\sigma\in E^{r-2}$ 와 $a,b,c,d\in E$ 에 대해 다음 세 부호의 모임은 $+$ 와 $-$ 를 함께 포함하거나 $0$ 만으로 이루어진다.

$$
\begin{gathered}
\chi(\sigma,a,b)\chi(\sigma,c,d)\cr
-\chi(\sigma,a,c)\chi(\sigma,b,d)\cr
\chi(\sigma,a,d)\chi(\sigma,b,c)
\end{gathered}
$$

## 실현

$E$ 의 원소 $e$ 마다 벡터 $v_e\in\mathbb R^r$ 가 있어서 $\chi(e_1,\dots,e_r)$ 가 행렬식 $\det(v_{e_1},\dots,v_{e_r})$ 의 부호와 같으면 $\chi$ 가 **실현 가능(realizable)** 하다고 한다. 평면의 점 $p=(x,y)$ 는 $(1,x,y)\in\mathbb R^3$ 으로 바꾸어 계수 $3$ 인 부호 함수를 얻는다. 직관 절의 부호가 이렇게 얻은 것이다.

# 성질

## 실현 가능한 부호 함수

정리. 벡터의 배치에서 얻은 부호 함수는 위 세 공리를 만족한다.

교대성은 행렬식의 성질이다. 세 항 조건은 행렬식 사이의 Grassmann–Plücker 관계식에서 나온다.

$$
\lbrack\sigma ab\rbrack\lbrack\sigma cd\rbrack-\lbrack\sigma ac\rbrack\lbrack\sigma bd\rbrack+\lbrack\sigma ad\rbrack\lbrack\sigma bc\rbrack=0
$$

$\lbrack\cdot\rbrack$ 는 행렬식이다. 실수 세 개의 합이 $0$ 이면 셋이 모두 $0$ 이거나 양수와 음수가 함께 있다.

## 실현할 수 없는 유향 matroid

정리. 공리를 만족하지만 실현할 수 없는 계수 $3$ 의 유향 matroid 가 있다[^1].

[Pappus 정리](pappus-theorem.md)는 두 직선 위에 세 점씩 놓으면 엇갈려 이은 세 교점이 한 직선 위에 있다고 한다. 이 배치의 아홉 점에서, 마지막 세 점이 한 직선 위에 있지 않다는 것만 바꾼 원소 $9$ 개의 유향 matroid 가 있다. 아래의 위상적 표현 정리의 그림으로는 직선 하나를 한 점 근처에서만 살짝 휜 배열이다. 이것을 실현하는 점은 Pappus 정리에 어긋나므로 없다.

## 위상적 표현 정리

정리. 계수 $3$ 의 유향 matroid 는 사영평면의 의사직선 배열로 나타난다(Folkman–Lawrence, 1978)[^1].

**의사직선(pseudoline)** 은 사영평면에서 직선처럼 끊어지지 않고 한 바퀴 도는 곡선이고, 의사직선 배열은 둘마다 정확히 한 번 만나는 의사직선들의 모임이다. 의사직선을 모두 곧은 직선으로 바꿀 수 있는 것은 그 유향 matroid 가 실현 가능한 것과 동치다.

## Mnëv 보편성 정리

정리. 정수 계수 다항식의 등식과 엄격한 부등식 유한 개로 정의되는 집합마다, 실현 공간이 그 집합과 안정 동치인 계수 $3$ 의 유향 matroid 가 있다(Mnëv, 1988)[^2].

실현 공간은 실현하는 점 배치들을 사영 변환으로 묶은 공간이다. 이 정리로 유향 matroid 가 실현 가능한지 판정하는 문제는 정수 계수 다항식 연립이 실수해를 갖는지 판정하는 문제와 같은 어려움을 갖는다. Richter-Gebert 는 같은 결론을 4 차원 [볼록 다면체](convex-polytopes.md)의 면 구조로 옮겼다[^2].

# 활용

- 계산기하의 판정. [볼록 껍질 알고리즘](convex-hull-algorithms.md)은 세 점의 방향 부호만으로 볼록 껍질을 정한다. 그 알고리즘이 쓰는 정보는 점 배치의 유향 matroid 다.
- Radon 분할. 점 배치의 극소 일차 종속 관계에서 계수의 부호만 남긴 것을 유향 matroid 의 회로라 한다. 평면의 점 배치에서 회로의 양수 쪽 점과 음수 쪽 점은 볼록 껍질이 만나는 극소 분할을 이룬다. [Helly 정리](helly-theorem.md) 문서의 Radon 정리가 다루는 분할이다.
- 다면체의 실현. 면 격자가 주어졌을 때 그런 다면체가 있는지는 그 꼭짓점들의 유향 matroid 가 실현 가능한지로 바뀐다. 3 차원에서는 [Steinitz 정리](steinitz-theorem.md)가 답하고, 4 차원에서는 위 보편성 정리 때문에 일반적인 판정이 어렵다.

[^1]: A. Björner, M. Las Vergnas, B. Sturmfels, N. White, G. M. Ziegler, *Oriented Matroids*, 2nd ed., Cambridge University Press, 1999.
[^2]: J. Richter-Gebert, *Realization Spaces of Polytopes*, Lecture Notes in Mathematics 1643, Springer, 1996.

# 연관 문서

## 선수지식

- [Matroid](matroids.md)
- [행렬식](determinants.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #optimization #algorithms
