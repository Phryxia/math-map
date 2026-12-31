# 미술관 정리

# 개요

**미술관 정리(art gallery theorem)** 는 벽이 $n$ 개, 곧 꼭짓점이 $n$ 개인 다각형 모양의 미술관을 지키는 데 경비원이 $\lfloor n/3\rfloor$ 명이면 충분하고, 그만큼 필요한 미술관이 있다는 정리다. 경비원은 한 자리에 서서 벽에 가리지 않는 곳을 모두 본다. 볼록한 방은 한 명이면 되지만, 벽이 안으로 꺾여 들어간 미술관에서는 한 사람에게 보이지 않는 구석이 생긴다.

이 정리는 미술관을 [다각형 삼각분할](polygon-triangulation.md)로 삼각형들로 나누고 꼭짓점을 세 색으로 칠해, 한 색의 꼭짓점에 경비원을 두면 된다는 것으로 답한다.

# 직관

꼭짓점이 $(0,0)$, $(6,0)$, $(5,4)$, $(4,1)$, $(2,1)$, $(1,4)$ 인 빗 모양의 미술관을 본다. 아래쪽 띠에서 위로 뾰족한 이빨 둘이 솟아 있다. 오른쪽 이빨의 끝 $(5,4)$ 를 보려면 이빨의 두 벽을 아래로 늘인 쐐기 안에 서야 하고, 그 쐐기는 바닥에서 $x\ge 11/3$ 인 부분이다. 왼쪽 이빨의 끝 $(1,4)$ 를 보는 쐐기는 바닥에서 $x\le 7/3$ 이다.

두 쐐기의 안쪽 경계는 직선 $x=5+(y-4)/3$ 과 $x=1-(y-4)/3$ 이고, 두 직선은 $y=-2$ 에서 만난다. 그래서 미술관 안($y\ge 0$)에서는 오른쪽 쐐기가 늘 왼쪽 쐐기의 오른쪽에 있다. 두 쐐기는 겹치지 않으므로 경비원 한 명으로는 두 이빨 끝을 함께 볼 수 없다. 벽이 $6$ 개이고 경비원 $2=6/3$ 명이 필요하다. 이빨을 $k$ 개로 늘리면 벽 $3k$ 개에 경비원 $k$ 명이 필요하다.

![빗 모양 미술관과 점선 대각선 셋. 꼭짓점이 세 색으로 칠해져 있고, 같은 색의 두 꼭짓점 (0,0) 과 (5,4) 에 원이 둘러져 경비원 자리를 표시한다](figures/art-gallery-theorem-comb.svg)

그림의 점선은 미술관을 삼각형 넷으로 자른 대각선이다. 꼭짓점은 원, 사각형, 삼각형의 세 모양으로 칠했고, 모든 삼각형의 세 꼭짓점이 서로 다른 모양이다. 원 모양 두 꼭짓점 $(0,0)$ 과 $(5,4)$ 에 경비원을 두면 미술관 전체가 보인다.

# 정의

## 보이는 점

단순 다각형 $P$ 의 두 점 $x,y$ 를 잇는 선분이 $P$ 안에 있으면 $x$ 가 $y$ 를 **본다(sees)** 고 한다. 점들의 집합 $G\subseteq P$ 가 있어 $P$ 의 모든 점 $y$ 마다 $y$ 를 보는 $G$ 의 점이 하나 이상 있으면 $G$ 가 $P$ 를 **지킨다(guards)** 고 하고, $G$ 의 점을 **경비원(guard)** 이라 한다.

직관 절에서 $(0,0)$ 은 왼쪽 이빨 끝 $(1,4)$ 를 보지만 오른쪽 이빨 끝 $(5,4)$ 는 보지 못한다. $\lbrace(0,0),(5,4)\rbrace$ 는 미술관을 지킨다.

## 미술관 함수

꼭짓점이 $n$ 개인 단순 다각형들 가운데 가장 많은 경비원이 필요한 것의 경비원 수를 $g(n)$ 이라 한다. 다각형마다 필요한 최소 경비원 수를 구하고, 그 최댓값을 $n$ 마다 취한 것이다. 삼각형은 경비원 한 명이 지키므로 $g(3)=1$ 이고, 직관 절의 빗은 $g(6)\ge 2$ 를 보인다.

# 성질

## 미술관 정리

정리. $n\ge 3$ 이면 $g(n)=\lfloor n/3\rfloor$ 다[^1].

$n=3k$ 이면 직관 절의 이빨 $k$ 개인 빗에서 이빨 끝을 보는 쐐기들이 서로 겹치지 않으므로 $g(n)\ge k=\lfloor n/3\rfloor$ 이다. $n$ 이 $3$ 의 배수가 아니면 빗의 바닥 변을 바깥으로 살짝 꺾어 꼭짓점을 한두 개 더 넣는다. 이빨 끝을 보는 쐐기는 바뀌지 않으므로 같은 하한이 나온다. 아래는 $g(n)\le\lfloor n/3\rfloor$ 의 증명이다.

## 세 색 증명

상한은 세 색 칠하기로 증명한다[^2]. 다각형을 삼각분할하면 변과 대각선으로 이은 [그래프](graphs.md)의 꼭짓점을 세 색으로 칠해, 모든 삼각형의 세 꼭짓점이 서로 다른 색이 되게 할 수 있다.

증명의 요지. 삼각형이 하나이면 세 꼭짓점에 세 색을 쓴다. 삼각형이 둘 이상이면, 다각형 삼각분할 문서의 두 귀 정리의 증명처럼 정해 둔 삼각분할의 쌍대 트리에 잎인 삼각형이 있고, 그 삼각형은 두 변이 다각형의 변인 귀다. 그 귀를 떼어 낸 다각형과 남은 삼각형들을 귀납법으로 칠하면, 귀의 밑변 두 끝은 이미 서로 다른 색이고, 귀의 끝 꼭짓점에는 남은 셋째 색을 준다. 이것은 [그래프 색칠](graph-coloring.md)에서 이 그래프의 채색수가 $3$ 이라는 것이다.

세 색의 꼭짓점 수를 더하면 $n$ 이므로 가장 적게 쓰인 색은 $n/3$ 개 이하이고, 개수는 정수이므로 $\lfloor n/3\rfloor$ 개 이하다. 모든 삼각형에 그 색의 꼭짓점이 하나 있고 삼각형은 볼록이므로, 그 꼭짓점에 선 경비원이 삼각형 전체를 본다. 삼각형들이 다각형 전체를 덮으므로 그 색의 꼭짓점들이 다각형을 지킨다. 직관 절에서는 세 색이 두 번씩 쓰여 어느 색을 골라도 경비원 $2$ 명이다.

## 변형

- [직교 미술관 정리](orthogonal-art-gallery-theorem.md). 모든 변이 수평이나 수직인 다각형은 꼭짓점에 선 경비원 $\lfloor n/4\rfloor$ 명으로 충분하다[^3].
- 구멍이 있는 다각형. 바깥 경계와 구멍들의 꼭짓점이 모두 $n$ 개이고 구멍이 $h$ 개이면, 아무 점에나 설 수 있는 경비원 $\lfloor(n+h)/3\rfloor$ 명으로 충분하고 이 수가 필요한 경우가 있다[^4][^7].
- 최소 경비원 계산. 주어진 다각형을 지키는 최소 꼭짓점 경비원 수를 구하는 문제는 NP-난해(NP-hard, NP 는 nondeterministic polynomial time)이고, 증명을 바꾸면 변이나 점에 선 경비원에서도 NP-난해다[^5]. 경비원이 아무 점에나 설 수 있으면 이 문제는 ∃ℝ-완전(∃ℝ-complete)이다[^6]. 곧 실수 존재 이론(existential theory of the reals), 다시 말해 실수 다항식 연립계에 해가 있는지 묻는 판정 문제와 서로 다항시간에 환원된다.

# 활용

- 감시 장치 배치. 건물의 평면도에 카메라를 둘 자리를 정할 때, 삼각분할과 세 색 칠하기가 꼭짓점 $\lfloor n/3\rfloor$ 개 이하의 배치를 준다.
- 로봇과 센서의 탐색. 방 안의 모든 곳을 보아야 하는 이동 로봇의 경로 계획에서, 경비원 자리를 먼저 정하고 그 점들을 도는 경로를 찾는다.

[^1]: V. Chvátal, "A combinatorial theorem in plane geometry", *Journal of Combinatorial Theory, Series B* **18** (1975), no. 1, 39–41, DOI 10.1016/0095-8956(75)90061-1.
[^2]: S. Fisk, "A short proof of Chvátal's watchman theorem", *Journal of Combinatorial Theory, Series B* **24** (1978), no. 3, 374, DOI 10.1016/0095-8956(78)90059-X.
[^3]: J. Kahn, M. Klawe, D. Kleitman, "Traditional galleries require fewer watchmen", *SIAM Journal on Algebraic and Discrete Methods* **4** (1983), no. 2, 194–206, DOI 10.1137/0604020.
[^4]: F. Hoffmann, M. Kaufmann, K. Kriegel, "The art gallery theorem for polygons with holes", *Proceedings of the 32nd IEEE Symposium on Foundations of Computer Science* (1991), 39–48, DOI 10.1109/SFCS.1991.185346.
[^5]: D. T. Lee, A. K. Lin, "Computational complexity of art gallery problems", *IEEE Transactions on Information Theory* **32** (1986), no. 2, 276–282, DOI 10.1109/TIT.1986.1057165.
[^6]: M. Abrahamsen, A. Adamaszek, T. Miltzow, "The art gallery problem is ∃ℝ-complete", *Proceedings of the 50th ACM Symposium on Theory of Computing* (2018), arXiv:1704.06969. 학술지 판은 *Journal of the ACM* **69** (2022), no. 1, DOI 10.1145/3486220.
[^7]: I. Bjorling-Sachs, D. L. Souvaine, "An efficient algorithm for guard placement in polygons with holes", *Discrete & Computational Geometry* **13** (1995), 77–109.

# 연관 문서

## 선수지식

- [다각형 삼각분할](polygon-triangulation.md)
- [그래프 색칠](graph-coloring.md)

## 더 알아보기

- [직교 미술관 정리](orthogonal-art-gallery-theorem.md)

#algorithms #computation #combinatorics #graph_theory
