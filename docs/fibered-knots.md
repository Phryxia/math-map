# 올이 있는 매듭

# 개요

**올이 있는 매듭(fibered knot)** 은 매듭의 여집합이 한 곡면을 원을 따라 한 바퀴 돌려 얻은 꼴인 매듭이다. 삼엽매듭의 여집합은 구멍 하나 뚫린 원환면을 돌리며 쌓아 채울 수 있고, 돌기 전과 돈 뒤의 곡면을 잇는 사상 하나가 여집합을 정한다. 매듭 $5_2$ 는 이렇게 채울 수 없다.

매듭이 올이 있는지는 [Alexander 다항식](alexander-polynomial.md)의 최고차 계수로 먼저 걸러진다. 올이 있으면 여집합의 기하는 곡면 위의 사상 하나로 계산된다.

# 직관

삼엽매듭 $K$ 의 여집합을 [Milnor 올화](milnor-fibration.md)로 본다. 원점 둘레의 작은 구면 $S^3\subset\mathbb C^2$ 위에서 함수 $f(x,y)=y^2-x^3$ 의 영점 집합이 삼엽매듭 $K$ 다. $f$ 의 값의 편각이 $\theta$ 인 점들은 구멍 하나 뚫린 원환면 $F_\theta$ 이고 테두리가 $K$ 다. $\theta$ 가 $0$ 에서 $2\pi$ 까지 돌면 이 곡면들이 겹치지 않고 여집합을 채운다.

$\theta=2\pi$ 의 곡면은 $F_0$ 과 같은 곡면이지만, 따라 돌아온 점은 제자리가 아니다. 그 어긋남이 사상 $h\colon F_0\to F_0$ 이고, 구멍 뚫린 원환면의 첫 호몰로지 $H_1(F_0)\cong\mathbb Z^2$ 의 기저에서 $h$ 는 다음 행렬로 작용한다.

$$
\begin{pmatrix}1&1\cr -1&0\end{pmatrix}
$$

이 행렬의 특성다항식 $t^2-t+1$ 이 삼엽매듭의 Alexander 다항식이다. 여섯 제곱하면 항등행렬이 되어 $h$ 가 위수 $6$ 인 것과 맞는다.

# 정의

## 올이 있는 매듭

$S^3$ 의 매듭 $K$ 에 대해 사상 $p\colon S^3\setminus K\to S^1$ 이 [올다발](fibrations.md)이고, 각 올의 폐포가 $K$ 를 경계로 갖는 [Seifert 곡면](seifert-surfaces.md)이면 $K$ 를 올이 있는 매듭이라 한다. 올 $F$ 를 그 매듭의 **올 곡면(fiber surface)** 이라 한다.

직관 절의 삼엽매듭은 올 곡면이 구멍 하나 뚫린 원환면인 올이 있는 매듭이다.

## 모노드로미

원 $S^1$ 을 한 바퀴 돌며 올을 따라 옮겨 얻는 사상 $h\colon F\to F$ 를 **모노드로미(monodromy)** 라 한다. $h$ 는 [사상류군](mapping-class-group.md)의 원소로 정해지고, 여집합은 $F\times\lbrack 0,1\rbrack$ 에서 $(x,1)$ 과 $(h(x),0)$ 을 붙인 공간이다.

직관 절의 $h$ 는 위의 $2\times 2$ 행렬로 $H_1(F_0)$ 에 작용하는 위수 $6$ 의 사상이다.

# 성질

## Alexander 다항식의 판정

올이 있는 매듭의 Alexander 다항식은 모노드로미가 $H_1(F)$ 에 일으키는 행렬의 특성다항식이다. 그래서 최고차 계수와 최저차 계수가 $\pm 1$ 이고, 차수는 올 곡면의 종수의 두 배다.

매듭 $5_2$ 의 Alexander 다항식은 $2t^2-3t+2$ 이다. 최고차 계수가 $2$ 이므로 $5_2$ 는 올이 있는 매듭이 아니다. 이 판정의 역은 성립하지 않는다.

## Stallings 올화 정리

Stallings 올화 정리(Stallings fibration theorem)에 따르면, 매듭 $K$ 가 올이 있을 필요충분조건은 매듭군 $\pi_1(S^3\setminus K)$ 의 교환자 부분군이 유한생성이라는 것이다[^1]. 이때 교환자 부분군은 올 곡면의 기본군인 자유군이다.

## 8자 매듭

8자 매듭(figure-eight knot)도 올 곡면이 구멍 하나 뚫린 원환면인 올이 있는 매듭이다. 모노드로미가 $H_1$ 에 일으키는 행렬은 다음 행렬이다.

$$
\begin{pmatrix}2&1\cr 1&1\end{pmatrix}
$$

특성다항식 $t^2-3t+1$ 이 8자 매듭의 Alexander 다항식이다. 고윳값 $(3\pm\sqrt5)/2$ 가 단위근이 아니므로 이 사상은 주기적이지 않다.

## 모노드로미와 여집합의 기하

모노드로미의 Nielsen–Thurston 분류(Nielsen–Thurston classification)는 여집합의 기하를 정한다. 모노드로미가 주기적이면 여집합은 Seifert 올다양체(Seifert fibered space)이고 매듭은 [원환면 매듭](torus-knots.md)이다. 의사 Anosov 이면 여집합에 쌍곡 구조가 있다[^2]. 삼엽매듭은 주기적인 경우이고, 8자 매듭은 의사 Anosov 인 경우다.

# 활용

- 특이점. 평면 곡선 특이점에서 나오는 매듭은 Milnor 올화로 모두 올이 있는 매듭이다.
- 매듭 Floer 호몰로지. [Heegaard Floer 호몰로지](heegaard-floer-homology.md)의 매듭 판본은 최고 Alexander 차수의 군이 $\mathbb Z$ 인지로 올이 있는 매듭을 판정한다[^3].
- 3차원 다양체. 모노드로미를 의사 Anosov 사상으로 고르면 쌍곡 3차원 다양체가 나오고, 8자 매듭의 여집합이 그 예다.

[^1]: J. Stallings, "On fibering certain 3-manifolds", in *Topology of 3-Manifolds and Related Topics*, Prentice-Hall, 1962, 95–100.

[^2]: W. P. Thurston, "Hyperbolic structures on 3-manifolds, II: Surface groups and 3-manifolds which fiber over the circle", preprint, 1986 (arXiv:math/9801045).

[^3]: Y. Ni, "Knot Floer homology detects fibred knots", Inventiones Mathematicae 170 (2007), 577–608.

# 연관 문서

## 선수지식

- [Alexander 다항식](alexander-polynomial.md)
- [올화](fibrations.md)

## 더 알아보기

아직 연결한 문서가 없다.

#topology #algebraic_topology
