# 움직이는 다면체

# 개요

**움직이는 다면체(flexible polyhedron)** 는 면을 휘지 않는 판으로, 모서리를 경첩으로 두었을 때 면의 모양을 지킨 채 연속으로 모양이 바뀌는 닫힌 다면체다. 종이로 접은 아코디언의 주름 풀무는 접히고 펴지며 안의 부피가 바뀌는데, 이때 주름 사이의 종이가 조금씩 휜다. 종이 대신 휘지 않는 삼각형 판을 쓰면 닫힌 다면체가 움직일 수 있는지, 움직인다면 부피도 바뀌는지가 물음이다.

자기 자신과 만나지 않으면서 움직이는 다면체가 있다는 것을 Connelly 가 보였다. 풀무 정리는 그런 다면체가 움직이는 동안 부피가 바뀌지 않는다고 답한다.

# 직관

막대 네 개로 만든 정사각형 틀은 마름모로 찌그러진다. 정사각형 판 여섯 장을 경첩으로 이어 만든 정육면체 상자는 [Cauchy 강성 정리](cauchy-rigidity-theorem.md)에 따라 찌그러지지 않는다. 이 정리는 볼록한 다면체에만 성립하므로, 오목한 곳이 있는 다면체가 움직일 수 있는지가 남는다.

면이 모두 삼각형인 닫힌 다면체로 자유도를 센다. 꼭짓점이 $V$ 개이면 꼭짓점의 좌표는 $3V$ 개다. 면이 삼각형이므로 모서리마다 면이 둘, 면마다 모서리가 셋이어서 $2E=3F$ 이고, [Euler 지표](euler-characteristic.md)의 Euler 공식(Euler's formula) $V-E+F=2$ 와 합치면 모서리 수는 $E=3V-6$ 이다. 모서리 길이를 지키는 조건이 $3V-6$ 개이므로 남는 자유도는 $6$ 이고, 이것은 공간에서 다면체 전체를 옮기고 돌리는 자유도와 같다.

조건의 수와 좌표의 수가 정확히 맞으므로 모서리 길이를 아무렇게나 잡으면 다면체는 움직이지 않는다. 움직이려면 조건들이 서로 독립이 아니게 되는 특별한 길이와 배치가 있어야 한다. 팔면체는 꼭짓점 $6$ 개, 모서리 $12$ 개이고, 이런 특별한 팔면체를 Bricard 가 찾았다.

# 정의

## 다면체 곡면의 배치

면이 삼각형인 구면 꼴 다면체 곡면의 꼭짓점 집합을 $V$, 모서리 집합을 $E$ 라 하자. 꼭짓점마다 공간의 점을 주는 사상 $p\colon V\to\mathbb R^3$ 가 각 삼각형 면의 세 꼭짓점을 한 직선 위에 놓지 않으면 $p$ 를 그 곡면의 **배치(realization)** 라 한다. 서로 다른 면이 공유하는 꼭짓점과 모서리에서만 만나면 배치가 **매장(embedded)** 이라 한다.

직관 절의 정육면체는 정사각형 면마다 대각선을 하나씩 그어 삼각형 $12$ 개로 나누면 꼭짓점 $8$ 개, 모서리 $18$ 개인 매장 배치다.

## 움직임

배치 $p$ 에서 시작하는 연속인 배치의 족 $p\_t$ $(0\le t\le 1)$ 가 모든 모서리 $uv\in E$ 와 모든 $t$ 에서 다음을 만족한다고 하자.

$$
\vert p_t(u)-p_t(v)\vert=\vert p(u)-p(v)\vert
$$

모든 $p\_t$ 가 $p$ 를 공간의 합동 이동으로 옮긴 것이 아니면 $p\_t$ 를 **움직임(flex)** 이라 하고, 움직임이 있는 배치를 **움직이는 다면체** 라 한다. 정육면체 배치에는 움직임이 없다.

# 성질

## 볼록 다면체와 일반 배치

정리. 볼록 다면체의 배치는 움직이지 않는다.

움직임의 처음 짧은 동안 배치는 볼록하게 남으므로, Cauchy 강성 정리로 처음 배치와 합동이다.

정리. 구면 꼴 삼각형 곡면의 배치 가운데 움직이지 않는 것은 꼭짓점 좌표의 공간에서 조밀한 열린 집합을 이룬다(Gluck, 1975)[^1].

증명의 요지. 무한소 운동이 자명한 것뿐인 배치는 움직이지 않는다. 이 조건은 모서리 길이 조건을 미분한 $E\times 3V$ 행렬의 계수가 $3V-6$ 인 것이고, 어떤 소행렬식이 $0$ 이 아니라는 다항식 조건이다. 그래서 그런 배치의 집합은 비어 있지 않으면 조밀한 열린 집합이다. 비어 있지 않다는 것은 [Steinitz 정리](steinitz-theorem.md)로 얻은 볼록 배치에 Dehn 의 무한소 강성 정리를 써서 보인다.

## Bricard 팔면체

정리. 자기 자신과 만나는 움직이는 팔면체가 있다(Bricard, 1897)[^2].

Bricard 는 움직이는 팔면체를 세 꼴로 분류했다. 첫째 꼴은 마주 보는 꼭짓점 세 쌍이 모두 한 직선을 축으로 반 바퀴 돌린 대칭인 팔면체다. 세 꼴 모두 면끼리 서로 뚫고 지나가므로 매장이 아니다.

## Connelly 다면체와 Steffen 다면체

정리. 매장인 움직이는 다면체가 있다(Connelly, 1977)[^3].

Connelly 는 Bricard 팔면체에서 면끼리 뚫고 지나가는 부분을 잘라 내고 그 자리에 작은 다면체 조각을 붙여, 움직임을 남긴 채 자기 자신과 만나지 않게 했다. 이것을 줄인 Steffen 다면체는 꼭짓점 $9$ 개, 모서리 $21$ 개, 삼각형 면 $14$ 개이다.

## 풀무 정리

정리. 움직이는 다면체의 부피는 움직이는 동안 바뀌지 않는다(Connelly–Sabitov–Walz, 1997)[^4]. 이것을 **풀무 정리(bellows theorem)** 라 한다.

증명의 요지. Sabitov 는 곡면의 조합 구조마다, 계수가 모서리 길이의 제곱에 대한 다항식이고 최고차 계수가 $1$ 인 다항식 $Q$ 가 있어서 모든 배치의 부피 $\mathrm{Vol}$ 이 다음을 만족한다는 것을 보였다.

$$
\mathrm{Vol}^{n}+a_1(\ell)\thinspace\mathrm{Vol}^{n-1}+\cdots+a_n(\ell)=0
$$

$\ell$ 은 모서리 길이의 제곱을 모은 것이다. 움직이는 동안 $\ell$ 이 고정되므로 부피는 이 다항식의 유한 개의 근 가운데 하나에 머물고, 연속이므로 바뀌지 않는다.

사면체에서는 이 다항식이 [Heron 공식](heron-formula.md)의 Cayley–Menger 행렬식(Cayley–Menger determinant)이다. $d\_{ij}$ 를 꼭짓점 $i$, $j$ 사이 거리의 제곱이라 하면 다음이 성립한다.

$$
288\thinspace\mathrm{Vol}^2=\det\begin{pmatrix}0&1&1&1&1\cr 1&0&d_{12}&d_{13}&d_{14}\cr 1&d_{12}&0&d_{23}&d_{24}\cr 1&d_{13}&d_{23}&0&d_{34}\cr 1&d_{14}&d_{24}&d_{34}&0\end{pmatrix}
$$

## Dehn 불변량의 보존

정리. 공간의 움직이는 다면체는 움직이는 동안 [Dehn 불변량](dehn-invariant.md)이 바뀌지 않는다(Gaifullin–Ignashchenko, 2018)[^5].

부피도 바뀌지 않으므로, Sydler 정리에서 움직임의 처음 배치와 나중 배치는 잘라 붙이기 합동이다.

# 활용

- 강성 추측의 반례. 닫힌 다면체는 모두 움직이지 않는다는 강성 추측(rigidity conjecture)은 [강성 이론](rigidity-theory.md)의 물음이었고, Connelly 다면체가 이것을 부정했다. Cauchy 강성 정리에서 볼록성 조건을 뺄 수 없다는 것도 이 반례로 보인다.
- 거리 기하. 풀무 정리의 증명은 모서리 길이만 주어진 다면체의 부피가 유한 개의 값만 가질 수 있음을 보인다. 모서리 길이로 부피를 구하는 문제에서 후보의 수에 상한을 준다.

[^1]: H. Gluck, "Almost all simply connected closed surfaces are rigid", *Geometric Topology*, Lecture Notes in Mathematics 438, Springer, 1975, 225–239.
[^2]: R. Bricard, "Mémoire sur la théorie de l'octaèdre articulé", *Journal de Mathématiques Pures et Appliquées* (5) 3 (1897), 113–148.
[^3]: R. Connelly, "A counterexample to the rigidity conjecture for polyhedra", *Publications Mathématiques de l'IHÉS* 47 (1977), 333–338.
[^4]: R. Connelly, I. Sabitov, A. Walz, "The bellows conjecture", *Beiträge zur Algebra und Geometrie* 38 (1997), 1–10.
[^5]: A. A. Gaifullin, L. S. Ignashchenko, "Dehn invariant and scissors congruence of flexible polyhedra", *Proceedings of the Steklov Institute of Mathematics* 302 (2018), 130–145.

# 연관 문서

## 선수지식

- [Cauchy 강성 정리](cauchy-rigidity-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #combinatorics #algebra
