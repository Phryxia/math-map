# 정칙 matroid

# 개요

**정칙 matroid(regular matroid)** 는 어느 체 위에서도 벡터 목록으로 나타낼 수 있는 [matroid](matroids.md)다. 성분이 $0$ 과 $1$ 인 세 벡터 $(1,1,0)$, $(0,1,1)$, $(1,0,1)$ 은 실수 위에서는 일차독립이지만, $1+1=0$ 인 두 원소 체 위에서는 셋을 더하면 영벡터가 되어 종속이다. 어느 벡터 집합이 독립인지가 체에 따라 바뀌는 matroid 가 있고, 바뀌지 않는 matroid 가 정칙 matroid 다.

정칙 matroid 는 모든 정사각 부분행렬의 행렬식이 $0$, $1$, $-1$ 인 행렬의 열로 나타나는 matroid 와 같다. 이 행렬식들은 어느 체에서 계산해도 $0$ 인지 아닌지가 같으므로, 독립인 열의 집합도 체와 상관없이 같다.

# 직관

세 벡터 $(1,1,0)$, $(0,1,1)$, $(1,0,1)$ 을 열로 놓은 행렬의 [행렬식](determinants.md)은 $2$ 다. 실수 위에서는 $2\ne 0$ 이므로 세 열이 독립이다. 두 원소 체에서는 $2=1+1=0$ 이므로 같은 세 열이 종속이다. 계산은 같은 정수 식으로 하고, 그 값이 $0$ 인지만 체에 따라 갈린다.

행렬식이 $1$ 이나 $-1$ 이면 어느 체에서도 $0$ 이 아니다. 그래서 정사각 부분행렬의 행렬식이 모두 $0$, $1$, $-1$ 가운데 하나인 행렬은 어느 체에서 읽어도 같은 열 집합이 독립이다. 방향을 준 삼각형의 세 간선 $a\to b$, $b\to c$, $a\to c$ 에 시작점 $1$, 끝점 $-1$ 을 적은 열 $(1,-1,0)$, $(0,1,-1)$, $(1,0,-1)$ 이 그런 행렬이고, 첫째와 둘째의 합이 셋째이므로 어느 체에서도 세 열이 종속이다.

두 원소 체 위의 영이 아닌 벡터 일곱 개 전부로 이루어진 matroid 는 다르다. 이 일곱 벡터에는 처음의 세 벡터가 종속인 집합으로 들어 있다. 실수 위에서 같은 독립 관계를 갖는 벡터 일곱 개를 찾으려 하면 그 가운데 셋이 처음의 세 벡터의 상수배로 정해지고, 그 행렬식 $2$ 가 $0$ 이어야 한다. 이 matroid 는 $1+1=0$ 인 체에서만 나타난다.

# 정의

## 표현

$E$ 위의 matroid $M$ 과 체 $\mathbb F$ 가 있다. 각 원소 $e\in E$ 에 벡터 $v_e\in\mathbb F^r$ 을 대응시켜, $E$ 의 부분집합이 $M$ 에서 독립인 것과 그 벡터들이 일차독립인 것이 동치이면 이 대응을 $M$ 의 $\mathbb F$ 위 **표현(representation)** 이라 한다. 벡터들을 열로 놓은 $r\times\lvert E\rvert$ 행렬로도 적는다. 두 원소 [유한체](finite-fields.md) $\mathbb F_2$ 위에서 표현되는 matroid 가 [이진 matroid](binary-matroids.md)다.

직관 절의 일곱 벡터가 정하는 matroid 를 **Fano matroid(Fano matroid)** $F_7$ 이라 한다. 원소 일곱 개에 계수는 $3$ 이고, 세 원소짜리 종속집합이 일곱 개다. 그 가운데 하나가 $\lbrace(1,1,0),(0,1,1),(1,0,1)\rbrace$ 이다.

## 정칙 matroid

모든 체 위에서 표현되는 matroid 를 **정칙 matroid** 라 한다.

모든 정사각 부분행렬의 행렬식이 $0$, $1$, $-1$ 가운데 하나인 [완전 단일모듈 행렬](totally-unimodular-matrices.md)은 성분이 $0$, $1$, $-1$ 이므로 어느 체의 행렬로도 읽을 수 있다. 직관 절의 삼각형 행렬이 그 예이고, 그 열들이 정하는 matroid 는 삼각형의 그래프 matroid 다.

# 성질

## Tutte 정리

matroid $M$ 에 대해 다음은 동치다[^1].

1. $M$ 은 정칙이다.
2. $M$ 은 실수 위의 완전 단일모듈 행렬로 표현된다.
3. $M$ 은 이진이고, 표수(characteristic)가 $2$ 가 아닌 어떤 체 위에서 표현된다.
4. $M$ 은 이진이고, $F_7$ 과 그 쌍대 $F_7^\ast$ 을 마이너로 갖지 않는다.

2 에서 1 은 직관 절의 논법이다. 열 집합이 독립인 것은 그 열들로 만든 어떤 정사각 부분행렬의 행렬식이 $0$ 이 아닌 것과 같고, 그 행렬식은 $\pm 1$ 이나 $0$ 이어서 어느 체에서나 같은 판정이 나온다.

1 에서 4 는 세 사실에서 나온다. 표현되는 matroid 의 마이너와 쌍대도 같은 체 위에서 표현되고, $F_7$ 은 표수 $2$ 인 체에서만 표현되며, 따라서 $F_7^\ast$ 도 그렇다. 4 에서 2 가 어려운 방향이고, Tutte 는 이를 matroid 의 호모토피 정리로 증명했다.

3 의 체를 세 원소 체로 잡으면, matroid 가 정칙인 것은 이진이면서 [삼진 matroid](ternary-matroids.md)인 것과 같다.

## Fano matroid 의 표수

$F_7$ 이 체 $\mathbb F$ 위에서 표현되면 $\mathbb F$ 의 표수는 $2$ 다.

행과 열에 영이 아닌 수를 곱해도 독립 관계는 바뀌지 않으므로, 서로 독립인 세 원소를 $e_1,e_2,e_3$ 으로, 그 셋 어느 둘과도 종속을 이루지 않는 원소를 $(1,1,1)$ 로 둘 수 있다. $e_1,e_2$ 와 종속이고 $e_3,(1,1,1)$ 과도 종속인 원소는 두 평면의 교선 위에 있으므로 $(1,1,0)$ 의 상수배다. 같은 방법으로 나머지 두 원소는 $(0,1,1)$ 과 $(1,0,1)$ 이다. 이 셋은 $F_7$ 에서 종속이므로 직관 절의 행렬식 $2$ 가 $\mathbb F$ 에서 $0$ 이다.

## 쌍대와 그래프

정칙 matroid 의 쌍대는 정칙이다. $M$ 이 $\lbrack I\mid D\rbrack$ 로 표현되면 쌍대 $M^\ast$ 는 $\lbrack -D^{\mathsf T}\mid I\rbrack$ 로 표현되고, $D$ 가 완전 단일모듈이면 $-D^{\mathsf T}$ 도 그렇다.

방향을 준 그래프의 정점-간선 결합 행렬(incidence matrix)은 완전 단일모듈이므로 그래프 matroid 는 정칙이다. 그 쌍대인 쌍대그래프 matroid(cographic matroid)도 정칙이다. $F_7$ 은 이진이지만 정칙이 아니고, 균등 matroid $U_{2,4}$ 는 이진이 아니다.

## Seymour 분해 정리

**Seymour 분해 정리(Seymour decomposition theorem)** 에 따르면 정칙 matroid 는 모두 그래프 matroid, 쌍대그래프 matroid, 원소 열 개의 matroid $R_{10}$ 에서 시작해 1-합, 2-합, 3-합(1-, 2-, 3-sum)을 되풀이해 얻는다[^2]. $R_{10}$ 은 $\mathbb F_2^5$ 에서 성분 $1$ 이 정확히 셋인 벡터 열 개가 정하는 이진 matroid 이고, 그래프 matroid 도 쌍대그래프 matroid 도 아니다[^3].

1-합은 직합이다. 2-합은 두 matroid 를 원소 하나를 공유하도록 잇고 그 원소를 지우는 연산이고, 그래프에서는 두 그래프를 간선 하나에서 겹쳐 잇고 그 간선을 지우는 것이다. 3-합은 세 원소짜리 회로 하나를 공유하도록 잇고 그 세 원소를 지운다.

## 기저의 수

$M$ 이 행 계수가 꽉 찬 $r\times n$ 완전 단일모듈 행렬 $A$ 로 표현되면 기저의 수는 다음 행렬식이다.

$$
\det\bigl(AA^{\mathsf T}\bigr)
$$

[Cauchy–Binet 공식](cauchy-binet-formula.md)에 따라 이 값은 $r$ 개 열을 고른 정사각 부분행렬의 행렬식 제곱의 합이고, 각 항은 그 열들이 기저이면 $1$, 아니면 $0$ 이다. 직관 절의 삼각형 행렬에서 한 행을 지운 $2\times 3$ 행렬로 계산하면 다음 값이 나온다.

$$
\det\begin{pmatrix}2&-1\cr -1&2\end{pmatrix}=3
$$

이 값은 삼각형의 신장트리 세 개와 맞는다. 그래프 matroid 에서 이 식은 [행렬-트리 정리](matrix-tree-theorem.md)다.

# 활용

- 정수계획. 완전 단일모듈 행렬의 판정은 Seymour 분해 정리로 다항시간에 할 수 있다. 행렬을 분해해 그래프 쪽 조각과 $R_{10}$ 조각으로 나누고 조각마다 판정한다[^2].
- 금지된 마이너. 이진 matroid 의 $U_{2,4}$, 정칙 matroid 의 $F_7$ 과 $F_7^\ast$ 처럼 마이너로 닫힌 matroid 의 족을 금지된 마이너로 정하는 결과의 한 예다. [평면 그래프](planar-graphs.md)를 두 그래프 $K_5$ 와 $K_{3,3}$ 의 세분으로 정하는 Kuratowski 정리(Kuratowski's theorem)와 같은 꼴이다.
- 기저 세기. 정칙 matroid 의 기저 수는 행렬식 하나로 구할 수 있으므로 다항시간에 센다. 이진 matroid 를 $\mathbb F_2$ 위의 표현으로 같은 계산을 하면 기저 수의 홀짝만 나온다.

[^1]: W. T. Tutte, "A homotopy theorem for matroids, I, II", *Transactions of the American Mathematical Society* 88 (1958), 144–174.
[^2]: P. D. Seymour, "Decomposition of regular matroids", *Journal of Combinatorial Theory, Series B* 28 (1980), 305–359.
[^3]: J. Oxley, *Matroid Theory*, 2nd ed., Oxford University Press, 2011, 6 장과 13 장.

# 연관 문서

## 선수지식

- [Matroid](matroids.md)
- [이진 matroid](binary-matroids.md)
- [완전 단일모듈 행렬](totally-unimodular-matrices.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #linear_algebra #optimization
