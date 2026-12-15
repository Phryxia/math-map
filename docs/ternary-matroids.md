# 삼진 matroid

# 개요

**삼진 matroid(ternary matroid)** 는 원소가 $0,1,2$ 셋인 체에서 성분을 고른 벡터들로 나타낼 수 있는 [matroid](matroids.md)다. 원소 다섯 개 가운데 어느 두 개도 독립이고 어느 세 개는 종속인 matroid 를 이런 벡터로 나타내려 하면, 2 차원 공간에서 서로 상수배가 아닌 벡터 다섯 개가 있어야 한다. 이 체의 2 차원 공간에서 원점을 지나는 직선은 넷뿐이어서 이 matroid 는 나타낼 수 없다.

삼진 matroid 는 나타낼 수 없게 만드는 작은 matroid 네 개로 판정한다. 그 넷 가운데 어느 것도 삭제와 축약으로 얻을 수 없으면 삼진이다.

# 직관

체 $\mathbb F_3=\lbrace 0,1,2\rbrace$ 에서는 $1+2=0$ 이고 $2\cdot 2=1$ 이다. 2 차원 벡터 가운데 영이 아닌 것은 여덟 개이고, $v$ 와 $2v$ 는 같은 직선에 놓이므로 직선은 넷이다. 대표를 고르면 $(1,0)$, $(0,1)$, $(1,1)$, $(1,2)$ 다.

두 벡터가 일차독립인 것은 서로 상수배가 아닌 것, 곧 다른 직선에 놓인 것과 같다. 그래서 네 직선에서 하나씩 고른 네 벡터는 어느 둘도 독립이고, 2 차원이므로 어느 셋은 종속이다. 이것이 균등 matroid $U_{2,4}$ 의 표현이다.

같은 일을 다섯 원소로 하려면 직선이 다섯 개 있어야 한다. 직선이 넷뿐이므로 다섯 벡터 가운데 둘은 같은 직선에 놓여 종속이 된다. 그래서 $U_{2,5}$ 는 삼진이 아니다.

두 원소 체에서는 직선이 $(1,0)$, $(0,1)$, $(1,1)$ 셋뿐이라 $U_{2,4}$ 부터 나타낼 수 없다. 원소가 하나 늘어난 체에서는 한 단계 큰 $U_{2,5}$ 에서 막힌다.

# 정의

## 삼진 matroid

[유한체](finite-fields.md) $\mathbb F_3$ 위에서 표현할 수 있는 matroid 가 **삼진 matroid** 다. 곧 원소 $e$ 마다 벡터 $v_e\in\mathbb F_3^r$ 이 있어서, 부분집합이 독립인 것과 그 벡터들이 $\mathbb F_3$ 위에서 일차독립인 것이 동치다.

직관 절의 네 벡터를 열로 놓은 다음 행렬이 $U_{2,4}$ 의 삼진 표현이다.

$$
\begin{pmatrix}1&0&1&1\cr 0&1&1&2\end{pmatrix}
$$

어느 두 열로 만든 $2\times 2$ 행렬식도 $\mathbb F_3$ 에서 $0$ 이 아니다. 셋째와 넷째 열의 행렬식은 $1\cdot 2-1\cdot 1=1$ 이다.

## 네 금지 마이너

$U_{2,5}$ 는 원소 다섯 개에 계수가 $2$ 인 균등 matroid 이고, $U_{3,5}$ 는 그 쌍대다. Fano matroid $F_7$ 은 $\mathbb F_2^3$ 의 영이 아닌 벡터 일곱 개가 정하는 matroid 이고, $F_7^\ast$ 은 그 쌍대다. 정의는 [이진 matroid](binary-matroids.md)와 [정칙 matroid](regular-matroids.md) 문서에 있다.

# 성질

## Reid–Bixby–Seymour 정리

matroid 가 삼진인 것과 $U_{2,5}$, $U_{3,5}$, $F_7$, $F_7^\ast$ 을 마이너로 갖지 않는 것은 동치다[^1][^2]. Reid 가 1971 년 무렵 이 진술을 얻었으나 발표하지 않았고, Bixby 와 Seymour 가 1979 년에 따로 증명을 냈다[^3].

삼진이면 네 matroid 가 마이너로 없다는 방향은 다음 세 사실에서 나온다.

- 삼진 matroid 의 삭제와 축약은 다시 $\mathbb F_3$ 위에서 표현할 수 있다. 쌍대도 그렇다. $M$ 이 $\lbrack I\mid D\rbrack$ 로 표현되면 쌍대는 $\lbrack -D^{\mathsf T}\mid I\rbrack$ 로 표현할 수 있다.
- $U_{2,5}$ 는 직관 절의 직선 세기로 삼진이 아니고, 그 쌍대 $U_{3,5}$ 도 삼진이 아니다.
- $F_7$ 의 세 원소 $(1,1,0)$, $(0,1,1)$, $(1,0,1)$ 은 $\mathbb F_2$ 에서 합이 $0$ 이므로 $F_7$ 에서 종속이다. 이 셋으로 만든 행렬식은 $2$ 이고 $\mathbb F_3$ 에서 $2\ne 0$ 이다. 정칙 matroid 문서의 좌표 고정 논법으로 $F_7$ 의 어느 $\mathbb F_3$ 표현에서든 이 세 원소를 이 벡터들로 둘 수 있고, 그러면 셋이 독립이 되어 $F_7$ 과 어긋난다. 그래서 $F_7$ 은 삼진이 아니고, 쌍대인 $F_7^\ast$ 도 삼진이 아니다.

## 표현의 유일성

삼진 matroid 의 $\mathbb F_3$ 위 표현은 행 연산과 열에 $1$ 이나 $2$ 를 곱하는 연산을 빼면 하나뿐이다[^4]. 기저 $B$ 를 단위행렬로 놓으면, $e\notin B$ 의 열에서 영이 아닌 성분의 위치는 $B\cup\lbrace e\rbrace$ 에 든 유일한 회로인 기본 회로(fundamental circuit) $C(e,B)$ 가 정한다. 남는 것은 각 성분이 $1$ 인지 $2$ 인지다. Brylawski 와 Lucas 는 이 부호들을 열과 행의 상수배를 빼고 matroid 만으로 정할 수 있음을 증명했다.

## 정칙 matroid 와 견주기

matroid 가 정칙인 것과 이진이면서 삼진인 것은 동치다. 정칙 matroid 문서의 Tutte 특성화에 따르면 정칙인 것은 이진이고 표수가 $2$ 가 아닌 어떤 체 위에서 표현할 수 있는 것과 같고, $\mathbb F_3$ 의 표수는 $3$ 이다. 정칙 matroid 의 금지 마이너 $U_{2,4}$, $F_7$, $F_7^\ast$ 가운데 $U_{2,4}$ 는 이진의 금지 마이너이고, $F_7$ 과 $F_7^\ast$ 은 삼진의 금지 마이너다.

$U_{2,4}$ 는 삼진이지만 이진이 아니고, $F_7$ 은 이진이지만 삼진이 아니다. 그래서 두 족은 어느 쪽도 다른 쪽을 포함하지 않는다.

# 활용

- 금지 마이너의 수. 원소 $q$ 개인 체 $\mathbb F_q$ 위에서 표현할 수 있는 matroid 의 족은 마이너로 닫혀 있다. 이 족의 금지 마이너가 유한 개라는 진술이 **Rota 추측(Rota's conjecture)** 이다. $q=2$ 에서는 하나, $q=3$ 에서는 이 문서의 넷이고, $q=4$ 에서는 Geelen, Gerards, Kapoor 가 일곱 개임을 증명했다[^5].
- 삼진 부호. 표현 행렬의 행공간은 $\mathbb F_3$ 위의 선형 부호다. 길이 $12$ 인 삼진 [Golay 부호](golay-codes.md)가 이런 부호의 예다.
- 정칙성 판정. 이진 matroid 의 $\mathbb F_2$ 위 표현에서 $1$ 몇 개를 $2$ 로 바꿔 $\mathbb F_3$ 위의 표현을 얻으면 그 matroid 는 정칙이다. 이때 $2$ 를 $-1$ 로 읽은 정수 행렬은 [완전 단일모듈 행렬](totally-unimodular-matrices.md)이다[^3].

[^1]: R. E. Bixby, "On Reid's characterization of the ternary matroids", *Journal of Combinatorial Theory, Series B* 26 (1979), 174–204.
[^2]: P. D. Seymour, "Matroid representation over GF(3)", *Journal of Combinatorial Theory, Series B* 26 (1979), 159–173.
[^3]: J. Oxley, *Matroid Theory*, 2nd ed., Oxford University Press, 2011, 6 장.
[^4]: T. H. Brylawski, D. Lucas, "Uniquely representable combinatorial geometries", *Teorie Combinatorie*, Accademia Nazionale dei Lincei, 1976.
[^5]: J. Geelen, A. M. H. Gerards, A. Kapoor, "The excluded minors for GF(4)-representable matroids", *Journal of Combinatorial Theory, Series B* 79 (2000), 247–299.

# 연관 문서

## 선수지식

- [Matroid](matroids.md)
- [유한체](finite-fields.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #linear_algebra #field_theory
