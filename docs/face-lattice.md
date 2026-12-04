# 면 격자

# 개요

**면 격자(face lattice)** 는 볼록 다면체의 면 전체를 포함관계로 늘어놓은 순서다. 정사각형과 사다리꼴은 변의 길이와 각이 다르지만, 둘 다 꼭짓점 넷이 한 바퀴를 돌며 변 넷으로 이어진다. 정육면체를 한쪽으로 눌러 찌그러뜨린 육면체도 꼭짓점, 모서리, 면이 이어지는 방식은 정육면체와 같다.

좌표를 버리고 어느 꼭짓점이 어느 면에 드는지만 보면, 두 다면체가 같은 꼴인지는 두 면 격자가 순서를 지키며 일대일로 대응하는지로 정해진다.

# 직관

정사각형의 꼭짓점을 차례로 $a,b,c,d$ 라 한다. [볼록 다면체](convex-polytopes.md)의 면은 모든 점이 만족하는 부등식을 등식으로 바꾼 자리다. 부등식을 $0\cdot x\le0$ 으로 잡으면 정사각형 자신이, $0\cdot x\le1$ 로 잡으면 빈 집합이 나오므로 둘 다 면으로 센다.

면을 각각 그 면에 든 꼭짓점의 집합으로 적으면 다음 열 개다.

$$
\varnothing,\quad \lbrace a\rbrace,\quad \lbrace b\rbrace,\quad \lbrace c\rbrace,\quad \lbrace d\rbrace,\quad \lbrace a,b\rbrace,\quad \lbrace b,c\rbrace,\quad \lbrace c,d\rbrace,\quad \lbrace d,a\rbrace,\quad \lbrace a,b,c,d\rbrace
$$

사다리꼴의 꼭짓점을 차례로 $a,b,c,d$ 라 하면 같은 열 개가 나온다. 삼각형은 꼭짓점 셋과 변 셋이라 목록이 다르다.

열 개를 포함관계로 놓고 작은 것을 아래에 그리면 다음 그림이 된다. 선은 바로 위아래로 포함되는 두 면을 잇는다.

```mermaid
graph BT
  E["∅"] --> A["a"]
  E --> B["b"]
  E --> C["c"]
  E --> D["d"]
  A --> AB["ab"]
  B --> AB
  B --> BC["bc"]
  C --> BC
  C --> CD["cd"]
  D --> CD
  D --> DA["da"]
  A --> DA
  AB --> P["abcd"]
  BC --> P
  CD --> P
  DA --> P
```

$\lbrace a\rbrace$ 와 $\lbrace b\rbrace$ 를 둘 다 포함하는 가장 작은 면은 변 $\lbrace a,b\rbrace$ 다. 대각선 $ac$ 는 면이 아니므로 $\lbrace a\rbrace$ 와 $\lbrace c\rbrace$ 를 둘 다 포함하는 면은 정사각형 자신뿐이다. 두 면을 합치는 연산은 합집합이 아니고, 합집합을 포함하는 가장 작은 면을 고르는 연산이다.

# 정의

## 면 격자

$d$ 차원 볼록 다면체 $P$ 의 면 전체를 포함관계로 순서 지은 [부분순서](partial-orders.md)집합을 $P$ 의 면 격자라 하고 $L(P)$ 로 쓴다. 빈 면 $\varnothing$ 이 최소 원소, $P$ 자신이 최대 원소다.

직관 절의 정사각형에서 $L(P)$ 는 원소 열 개의 순서다. $\lbrace a\rbrace\le\lbrace a,b\rbrace$ 이고, $\lbrace a\rbrace$ 와 $\lbrace b,c\rbrace$ 는 비교되지 않는다.

## 조합적 동치

두 다면체 $P$, $Q$ 의 면 격자 사이에 순서를 보존하고 역사상도 순서를 보존하는 전단사가 있으면 $P$ 와 $Q$ 가 **조합적 동치(combinatorially equivalent)** 라 한다. 조합적 동치인 다면체 전체의 모임을 **조합적 유형(combinatorial type)** 이라 한다.

정사각형과 사다리꼴은 같은 이름의 꼭짓점끼리 보내는 전단사로 조합적 동치다. 삼각형의 면 격자는 원소가 여덟 개이므로 정사각형과 조합적 동치가 아니다.

## 등급

면 $F$ 의 **등급(rank)** 을 $\dim F+1$ 로 두고, 빈 면의 차원은 $-1$ 로 정한다. 정사각형에서 빈 면, 꼭짓점, 변, 정사각형 자신의 등급은 차례로 $0,1,2,3$ 이다.

등급이 $i+1$ 인 원소의 수가 f 벡터의 성분 $f_i$, 곧 $i$ 차원 면의 수다. 정사각형의 f 벡터 $(4,4)$ 는 그림의 둘째 층과 셋째 층의 원소 수다.

# 성질

## 격자 구조

정리. $L(P)$ 는 [격자](order-lattices.md)다. 두 면의 만남은 교집합이고, 이음은 두 면을 모두 포함하는 면 전체의 교집합이다[^1].

증명의 요지. 두 면이 다음 꼴이라 하자.

$$
F=P\cap\lbrace x: a\cdot x=b\rbrace,\qquad G=P\cap\lbrace x: c\cdot x=e\rbrace
$$

$P$ 의 모든 점이 $(a+c)\cdot x\le b+e$ 를 만족하고, 등호는 두 부등식이 모두 등호일 때만 성립하므로 $F\cap G$ 는 면이다. 유한한 순서에 최대 원소가 있고 두 원소마다 만남이 있으면, 두 원소 위에 있는 원소 전체의 만남이 이음이다.

## 다이아몬드 성질

정리. $L(P)$ 의 **극대 사슬(maximal chain)** 은 모두 길이가 $d+1$ 이다. 등급이 $2$ 차이 나는 두 면 $F\subset G$ 사이에는 면이 정확히 두 개 있다[^1].

정사각형에서 $\lbrace a\rbrace$ 와 정사각형 사이에는 변 $\lbrace a,b\rbrace$ 와 $\lbrace d,a\rbrace$ 가 있고, 빈 면과 변 $\lbrace a,b\rbrace$ 사이에는 꼭짓점 $\lbrace a\rbrace$ 와 $\lbrace b\rbrace$ 가 있다. 그림에서 이런 네 원소는 마름모를 이루므로 이 성질을 **다이아몬드 성질(diamond property)** 이라 한다.

3 차원에서 이 성질은 모서리마다 끝점이 둘이고, 모서리마다 그 모서리를 포함하는 면이 둘이라는 사실이다.

## 꼭짓점과 극대면의 포함 표

정리. 모든 면은 자기에게 든 꼭짓점들의 이음이고, 자기를 포함하는 극대면들의 만남이다[^1].

그래서 $L(P)$ 는 꼭짓점과 극대면 사이의 포함 관계 표 하나로 정해진다. 정사각형에서 꼭짓점 $\lbrace a\rbrace$ 는 이를 포함하는 두 변의 교집합 $\lbrace a,b\rbrace\cap\lbrace d,a\rbrace$ 다. 정육면체의 면 격자는 꼭짓점 $8$ 개와 면 $6$ 개의 포함 표로 정해지고, 표의 각 행에는 $1$ 이 세 개씩 있다.

## 단체의 면 격자

$d$ 차원 **단체(simplex)** 는 일반 위치의 점 $d+1$ 개의 볼록 껍질이다. 꼭짓점 집합의 부분집합은 모두 면이므로, 단체의 면 격자는 꼭짓점 집합의 멱집합을 포함관계로 놓은 [Boole 대수](boolean-algebras.md)다. 삼각형의 면 격자는 꼭짓점 셋의 부분집합 여덟 개다.

## 쌍대 다면체

정리. 원점을 내부에 둔 다면체 $P$ 와 그 쌍대 다면체 $P^\circ$ 에서, $L(P^\circ)$ 는 $L(P)$ 의 순서를 뒤집은 순서와 동형이다[^1].

동형은 면 $F$ 를 다음 면으로 보낸다.

$$
F^\diamond=\lbrace y\in P^\circ:\thinspace x\cdot y=1\text{ for all }x\in F\rbrace
$$

정육면체의 꼭짓점 $8$ 개가 정팔면체의 면 $8$ 개로, 정육면체의 면 $6$ 개가 정팔면체의 꼭짓점 $6$ 개로 간다. 정사각형의 쌍대는 $45$ 도 돌린 정사각형이고, 그림의 순서를 뒤집어도 같은 모양이다.

## Euler 순서집합

정리. $L(P)$ 의 모든 구간 $\lbrack F,G\rbrack$ 에서 등급이 짝수인 원소의 수와 홀수인 원소의 수가 같다[^2]. 이런 유한 등급 순서집합을 **Euler 순서집합(Eulerian poset)** 이라 한다.

정사각형 전체에서 등급이 짝수인 원소는 빈 면과 변 넷으로 $5$ 개, 홀수인 원소는 꼭짓점 넷과 정사각형으로 $5$ 개다.

증명의 요지. 구간 $\lbrack F,G\rbrack$ 는 어떤 다면체의 면 격자와 동형이다[^1]. 구간 $\lbrack\varnothing,P\rbrack$ 에서 짝수 등급과 홀수 등급의 수가 같다는 식에 $f_i$ 를 넣으면 다음과 같고, 이것이 볼록 다면체 문서의 Euler–Poincaré 관계식이다.

$$
f_0-f_1+\cdots+(-1)^{d-1}f_{d-1}=1-(-1)^d
$$

# 활용

- [Blind–Mani 정리](blind-mani-theorem.md). 단순 다면체에서는 꼭짓점과 모서리로 된 그래프가 면 격자를 정한다. 일반 다면체에서는 그렇지 않다. 4 차원 [순환 다면체](cyclic-polytopes.md) $C(6,4)$ 와 5 차원 단체는 그래프가 둘 다 꼭짓점 $6$ 개의 완전 그래프이지만 면 격자의 등급 수가 다르다.
- [Steinitz 정리](steinitz-theorem.md). 3 차원 다면체의 그래프는 단순하고 3-연결(3-connected)인 평면 그래프이고, 그런 그래프마다 그것을 그래프로 갖는 3 차원 다면체가 있다. 면은 평면 그림의 영역으로 정해지므로 3 차원 다면체의 조합적 유형은 그래프로 분류된다.
- 실현 문제(realization problem). 주어진 순서집합이 어떤 다면체의 면 격자인지 정하는 문제다. 4 차원 다면체의 경우 이 판정은 실수 위 다항 부등식 연립의 해가 있는지 정하는 문제와 같은 난이도다[^3]. 꼭짓점들의 [유향 matroid](oriented-matroids.md)가 실현 가능한지로 바꾸어 다룬다.
- 조합적 유형의 셈. 3 차원에서 극대면이 $6$ 개인 다면체의 조합적 유형은 $7$ 가지이고, 정육면체는 그 가운데 하나다[^4].

[^1]: G. M. Ziegler, *Lectures on Polytopes*, Graduate Texts in Mathematics 152, Springer, 1995, 2 장.
[^2]: R. P. Stanley, *Enumerative Combinatorics, Volume 1*, 2nd ed., Cambridge University Press, 2012, 3 장.
[^3]: J. Richter-Gebert, *Realization Spaces of Polytopes*, Lecture Notes in Mathematics 1643, Springer, 1996.
[^4]: B. Grünbaum, *Convex Polytopes*, 2nd ed., Graduate Texts in Mathematics 221, Springer, 2003, 13 장.

# 연관 문서

## 선수지식

- [볼록 다면체](convex-polytopes.md)
- [순서론의 격자](order-lattices.md)

## 더 알아보기

- [Blind–Mani 정리](blind-mani-theorem.md)
- [Cauchy 강성 정리](cauchy-rigidity-theorem.md)
- [껍질 벗기기 가능성](shellability.md)

#optimization #combinatorics #order_theory
