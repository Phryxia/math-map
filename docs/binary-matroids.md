# 이진 matroid

# 개요

**이진 matroid(binary matroid)** 는 성분이 $0$ 과 $1$ 이고 $1+1=0$ 으로 더하는 벡터들로 나타낼 수 있는 [matroid](matroids.md)다. 원소 네 개 가운데 어느 두 개도 독립이고 어느 세 개는 종속인 matroid 를 이런 벡터로 나타내려 하면, 영이 아니고 서로 다른 벡터 네 개가 2 차원 공간에 있어야 한다. 성분이 $0$ 과 $1$ 인 2 차원 벡터 가운데 영이 아닌 것은 $(1,0)$, $(0,1)$, $(1,1)$ 셋뿐이어서 이 matroid 는 나타낼 수 없다.

이진 matroid 는 벡터를 찾지 않고 회로만 보고 판정한다. 두 회로의 대칭차가 회로들로 나뉘는지, 회로와 쌍대회로가 짝수 개 원소에서 만나는지를 확인하면 된다.

# 직관

정점 $a,b,c,d$ 와 간선 $ab$, $bc$, $cd$, $da$, $ac$ 로 된 그래프를 본다. 네모 $a\text{–}b\text{–}c\text{–}d$ 에 대각선 $ac$ 를 더한 꼴이다.

![정점 a, b, c, d 를 네모로 잇고 대각선 ac 를 더한 그래프](figures/binary-matroids-square.svg)

간선마다 양 끝 정점의 자리에 $1$, 나머지 자리에 $0$ 을 적은 벡터를 둔다. $ab$ 는 $(1,1,0,0)$, $ac$ 는 $(1,0,1,0)$ 이다. 삼각형 $ab$, $bc$, $ac$ 의 벡터를 더하면 정점마다 $1$ 이 두 번 또는 영 번 더해지므로, $1+1=0$ 으로 계산하면 영벡터가 나온다. 어느 순환이든 정점마다 간선이 짝수 개 닿으므로 같은 일이 일어난다.

두 삼각형 $\lbrace ab,bc,ac\rbrace$ 와 $\lbrace ac,cd,da\rbrace$ 의 벡터 합을 다시 더하면, 둘에 함께 든 $ac$ 가 두 번 더해져 지워진다. 남는 것은 네모 $\lbrace ab,bc,cd,da\rbrace$ 이고 이것도 순환이다. 합이 영벡터인 두 집합의 대칭차는 합이 다시 영벡터이므로, 이런 벡터로 나타낸 matroid 에서 두 회로의 대칭차는 늘 합이 영벡터인 집합이 되어 회로들로 나뉜다.

개요의 네 원소 matroid 에서는 셋짜리 집합이 전부 회로다. $\lbrace 1,2,3\rbrace$ 과 $\lbrace 1,2,4\rbrace$ 의 대칭차는 $\lbrace 3,4\rbrace$ 이고, 이 집합은 독립이라 회로를 포함하지 않는다. 벡터를 찾아보지 않고도 이 matroid 를 $0$ 과 $1$ 의 벡터로 나타낼 수 없다는 것이 회로만으로 드러난다.

# 정의

## 이진 matroid

[유한체](finite-fields.md) $\mathbb F_2=\lbrace 0,1\rbrace$ 위에서 표현되는 matroid 가 **이진 matroid** 다. 곧 원소 $e$ 마다 벡터 $v_e\in\mathbb F_2^r$ 이 있어서, $E$ 의 부분집합이 독립인 것과 그 벡터들이 $\mathbb F_2$ 위에서 일차독립인 것이 동치다.

직관 절의 그래프에서 간선을 $ab$, $bc$, $cd$, $da$, $ac$ 순으로, 정점을 $a,b,c,d$ 순으로 놓으면 다음 행렬의 열이 그래프 matroid 의 이진 표현이다.

$$
\begin{pmatrix}1&0&0&1&1\cr 1&1&0&0&0\cr 0&1&1&0&1\cr 0&0&1&1&0\end{pmatrix}
$$

네 행을 더하면 영벡터이므로 이 행렬의 계수는 $3$ 이고, 그래프 matroid 의 계수 $3$ 과 같다.

## 쌍대회로

쌍대 matroid $M^\ast$ 의 회로를 $M$ 의 **쌍대회로(cocircuit)** 라 한다. $M$ 의 모든 기저와 만나는 극소 집합과 같고, 그래프 matroid 에서는 그래프를 두 덩이로 가르는 극소 간선 집합이다.

직관 절의 그래프에서 정점 $b$ 에 닿은 간선 $\lbrace ab,bc\rbrace$ 를 지우면 $b$ 가 떨어져 나가므로 이것이 쌍대회로다. $\lbrace a,b\rbrace$ 와 $\lbrace c,d\rbrace$ 를 가르는 $\lbrace bc,ac,da\rbrace$ 도 쌍대회로다.

## 기본 회로와 표준 표현

기저 $B$ 와 $e\notin B$ 에 대해 $B\cup\lbrace e\rbrace$ 에 든 회로는 하나뿐이고, 이것을 **기본 회로(fundamental circuit)** $C(e,B)$ 라 한다. 계수가 $r$ 인 이진 matroid 의 **표준 표현(standard representation)** 은 $r\times\lvert E\rvert$ 행렬 $\lbrack I\mid D\rbrack$ 이다. 여기서 $I$ 의 열은 $B$ 의 원소이고, $D$ 의 $(b,e)$ 성분은 $b\in C(e,B)$ 이면 $1$, 아니면 $0$ 이다.

직관 절의 그래프에서 신장트리 $B=\lbrace ab,bc,cd\rbrace$ 를 고른다. $C(ac,B)=\lbrace ab,bc,ac\rbrace$ 이고 $C(da,B)=\lbrace ab,bc,cd,da\rbrace$ 이므로, 열을 $ab$, $bc$, $cd$, $ac$, $da$ 순으로 놓은 표준 표현은 다음과 같다.

$$
\begin{pmatrix}1&0&0&1&1\cr 0&1&0&1&1\cr 0&0&1&0&1\end{pmatrix}
$$

셋째 순환 $\lbrace ac,cd,da\rbrace$ 의 열을 더하면 다음과 같다.

$$
(1,1,0)+(0,0,1)+(1,1,1)=(0,0,0)
$$

# 성질

## 동치 조건

matroid $M$ 에 대해 다음은 동치다[^1][^2].

1. $M$ 은 이진이다.
2. $M$ 은 균등 matroid $U_{2,4}$ 를 마이너로 갖지 않는다.
3. 모든 회로 $C$ 와 쌍대회로 $D$ 에 대해 $\lvert C\cap D\rvert$ 는 짝수다.
4. 서로 다른 두 회로의 대칭차는 서로 겹치지 않는 회로들의 합집합이다.

1 에서 3 의 증명. 회로 $C$ 는 극소 종속집합이고 $\mathbb F_2$ 의 영이 아닌 계수는 $1$ 뿐이므로 $\sum_{e\in C}v_e=0$ 이다. $E\setminus D$ 의 벡터들은 계수가 $r-1$ 인 부분공간을 생성하므로, 이 부분공간에서 $0$ 이고 그 밖에서 $1$ 인 일차함수 $f$ 가 존재한다. 그러면 $0=f\bigl(\sum_{e\in C}v_e\bigr)$ 는 $C\cap D$ 의 원소 수를 $2$ 로 나눈 나머지다.

직관 절의 그래프에서 쌍대회로 $\lbrace ab,bc\rbrace$ 에 대한 $f$ 는 정점 $b$ 의 행이다. 각 순환이 $b$ 에 닿는 간선 수는 $0$ 이나 $2$ 다.

1 에서 2 는 두 사실에서 나온다. 이진 matroid 의 삭제와 축약은 다시 $\mathbb F_2$ 위에서 표현되고, $U_{2,4}$ 는 개요의 세기로 이진이 아니다. 2 에서 1 이 어려운 방향이고 Tutte 가 증명했다[^1].

## 표현의 유일성

이진 matroid 의 $\mathbb F_2$ 위 표현은 기저 $B$ 를 정하면 행 연산을 빼고 하나로 정해진다. 표현 행렬에 행 연산을 해 $B$ 의 열을 단위행렬로 만들면, $e\notin B$ 의 열은 $v_e$ 를 $B$ 의 벡터로 쓴 계수다. 그 계수가 영이 아닌 자리는 $C(e,B)\setminus\lbrace e\rbrace$ 이고, $\mathbb F_2$ 에서 영이 아닌 값은 $1$ 뿐이므로 열 전체가 기본 회로로 정해진다.

그래서 matroid 가 이진인지는 한 번의 구성으로 판정된다. 기저 하나와 기본 회로들로 $\lbrack I\mid D\rbrack$ 를 만들고, 이 행렬의 열이 $M$ 을 표현하는지 확인한다. 표현하지 않으면 어떤 $\mathbb F_2$ 위 표현도 없다.

## 쌍대와 순환 공간

$M$ 이 $\lbrack I\mid D\rbrack$ 로 표현되면 쌍대 $M^\ast$ 는 $\lbrack D^{\mathsf T}\mid I\rbrack$ 로 표현된다. $\mathbb F_2$ 에서는 $-1=1$ 이므로 부호가 필요 없다. 그래서 이진 matroid 의 쌍대도 이진이다.

표현 행렬 $A$ 에 대해 $Ax=0$ 인 $x\in\mathbb F_2^E$ 를 그 $1$ 의 자리로 된 부분집합과 같게 본다. 이 부분집합들의 모임을 **순환 공간(cycle space)** 이라 하고, 그 원소는 정확히 서로 겹치지 않는 회로들의 합집합이다. $A$ 의 행공간의 원소는 서로 겹치지 않는 쌍대회로들의 합집합이다.

## 포함 관계

그래프 matroid 는 직관 절처럼 정점-간선 행렬로 이진 표현을 갖는다. [정칙 matroid](regular-matroids.md)는 모든 체 위에서 표현되므로 이진이다. 일곱 원소의 Fano matroid $F_7$ 은 이진이지만 정칙이 아니고, $U_{2,4}$ 는 이진이 아니다.

# 활용

- 이진 선형 부호. 표현 행렬 $A$ 의 행공간은 [오류정정부호](error-correcting-codes.md)의 이진 선형 부호이고, 부호어의 무게는 쌍대회로 합집합의 크기다. Greene 은 부호의 무게 열거자가 matroid 의 [Tutte 다항식](tutte-polynomial.md)으로 정해짐을 보였고, 쌍대 matroid 의 Tutte 다항식이 변수를 맞바꾼 것이라는 사실에서 [MacWilliams 항등식](macwilliams-identity.md)이 유도된다[^3].
- 그래프의 순환 공간. [그래프](graphs.md)에서 정점마다 짝수 개 간선이 닿는 간선 집합의 모임은 그래프 matroid 의 순환 공간이고, 간선 절단의 모임은 그 직교 여공간이다.
- 정칙 matroid 의 판정. Tutte 는 이진 matroid 가 정칙인 것과 $F_7$ 과 $F_7^\ast$ 을 마이너로 갖지 않는 것이 동치임을 보였다. 이 판정은 먼저 표준 표현으로 이진인지 확인하고 시작한다.

[^1]: W. T. Tutte, "A homotopy theorem for matroids, I, II", *Transactions of the American Mathematical Society* 88 (1958), 144–174.
[^2]: J. Oxley, *Matroid Theory*, 2nd ed., Oxford University Press, 2011, 9 장.
[^3]: C. Greene, "Weight enumeration and the geometry of linear codes", *Studies in Applied Mathematics* 55 (1976), 119–128.

# 연관 문서

## 선수지식

- [Matroid](matroids.md)
- [유한체](finite-fields.md)

## 더 알아보기

- [정칙 matroid](regular-matroids.md)

#combinatorics #linear_algebra #field_theory
