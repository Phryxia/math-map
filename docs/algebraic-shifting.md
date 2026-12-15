# 대수적 이동

# 개요

**대수적 이동(algebraic shifting)** 은 단체 복합체를 면의 수와 구멍의 수가 같은 이동된 복합체 하나로 바꾸는 방법이다. 꼭짓점 넷과 변 셋으로 된 그래프는 세 점을 잇는 삼각형에 외딴 점 하나를 더한 것일 수도, 네 점을 한 줄로 이은 경로일 수도 있다. [Kruskal–Katona 정리](kruskal-katona-theorem.md)는 면의 수만 보므로 두 그래프를 가르지 못한다. 대수적 이동은 앞의 것을 변 $12, 13, 23$ 과 꼭짓점 $4$ 로, 뒤의 것을 변 $12, 13, 14$ 로 보내고, 구멍의 수는 이동된 복합체에서 면을 세어 읽는다.

# 직관

꼭짓점 $1, 2, 3, 4$ 위의 두 그래프를 본다. $A$ 는 변 $23, 24, 34$ 로 된 삼각형 둘레와 외딴 꼭짓점 $1$ 이고, $B$ 는 변 $12, 23, 34$ 로 된 경로다. 둘 다 꼭짓점 넷, 변 셋이다. $A$ 는 두 조각이고 구멍이 하나이며, $B$ 는 한 조각이고 구멍이 없다.

두 변 $ij$ 와 $i'j'$ ($i\lt j$, $i'\lt j'$) 에서 $i\le i'$, $j\le j'$ 이면 $ij$ 가 $i'j'$ 보다 앞선다고 하자. 변 하나가 있으면 그보다 앞선 변도 모두 있는 그래프는 변 셋일 때 두 가지뿐이다. 하나는 $12, 13, 14$ 로 된 별이고, 다른 하나는 $12, 13, 23$ 으로 된 삼각형 둘레에 외딴 꼭짓점 $4$ 를 더한 것이다. 대수적 이동은 $A$ 를 뒤의 것으로, $B$ 를 앞의 것으로 보낸다.

이동된 그래프에서는 조각과 구멍을 세는 규칙이 단순하다. 꼭짓점 $1$ 과 이어지지 않은 꼭짓점 하나마다 조각이 하나 늘고, $1$ 을 포함하지 않는 변 $ij$ 가운데 $1ij$ 가 면이 아닌 것 하나마다 구멍이 하나 있다. 삼각형과 꼭짓점 $4$ 에서는 꼭짓점 $4$ 가 조각 하나를, 변 $23$ 이 구멍 하나를 더한다. 별에는 둘 다 없다.

# 정의

## 이동된 복합체

$1$ 부터 $n$ 까지의 수의 집합을 $\lbrack n\rbrack$ 으로 쓴다. 크기 $k$ 인 두 집합 $R,S\subseteq\lbrack n\rbrack$ 의 원소를 작은 것부터 $r_1,\dots,r_k$ 와 $s_1,\dots,s_k$ 로 적자. $\lbrack n\rbrack$ 위의 단체 복합체 $\Delta$ 는 모든 $i$ 에서 $r_i\le s_i$ 이고 $S\in\Delta$ 일 때 언제나 $R\in\Delta$ 이면 **이동된 복합체(shifted complex)** 라 한다. 직관 절의 별과 삼각형에 외딴 꼭짓점을 더한 것이 이동된 복합체이고, $A$ 와 $B$ 는 아니다. $A$ 에는 변 $23$ 이 있고 그보다 앞선 변 $12$ 가 없다.

면 $S$ 에서 원소 $j$ 를 그보다 작은 $i\notin S$ 로 바꾸는 조작을 되풀이하면 이동된 복합체가 나온다. 이 조작은 Kruskal–Katona 정리의 증명에서 쓰는 압축(compression)이고, 결과는 바꾸는 순서에 따라 달라진다.

## 외대수적 이동

$K$ 를 표수 $0$ 인 체라 하고 $V$ 를 기저 $e_1,\dots,e_n$ 인 $K$ 벡터공간이라 하자. 집합 $S$ 의 원소를 작은 것부터 $s_1,\dots,s_k$ 라 할 때 다음 원소를 $e_S$ 로 쓴다.

$$
e_S=e_{s_1}\wedge\dots\wedge e_{s_k}
$$

$\Delta$ 의 **외대수 면환(exterior face ring)** 은 [외대수](exterior-algebra.md) $\Lambda V$ 를 면이 아닌 $S$ 의 $e_S$ 가 생성하는 이데알 $J_\Delta$ 로 나눈 몫이다.

$f_1,\dots,f_n$ 을 $e_1,\dots,e_n$ 의 일반적인 일차결합으로 얻은 기저라 하고 $f_S$ 를 같은 방식으로 쓴다. 크기가 같은 두 집합 $R\ne S$ 에서 대칭차의 가장 작은 원소가 $R$ 에 있으면 $R\lt_L S$ 라 한다. $\Delta$ 의 **외대수적 이동(exterior algebraic shifting)** $\Delta^e$ 는 다음 집합족이다[^1].

$$
\Delta^e=\Bigl\lbrace S\subseteq\lbrack n\rbrack : f_S\notin\mathrm{span}\lbrace f_R : \vert R\vert=\vert S\vert,\thickspace R\lt_L S\rbrace+J_\Delta\Bigr\rbrace
$$

크기 $k$ 인 집합을 $\lt_L$ 순서로 훑으며, 앞선 것들과 $J_\Delta$ 로 나타낼 수 없는 $f_S$ 를 고른다. 고른 $f_S$ 들이 몫의 $k$ 차 성분의 기저가 된다.

## 환원 Betti 수

$\Delta$ 의 $K$ 계수 [단체 호몰로지](homology.md)의 차원을 $\beta_i(\Delta)$ 라 할 때, **환원 Betti 수(reduced Betti number)** 는 $\tilde\beta_0=\beta_0-1$ 이고 $i\ge 1$ 에서 $\tilde\beta_i=\beta_i$ 다. 직관 절의 $A$ 는 $\tilde\beta_0=1$, $\tilde\beta_1=1$ 이고 $B$ 는 둘 다 $0$ 이다.

# 성질

## 면의 수의 보존

$\Delta^e$ 와 $\Delta$ 는 크기마다 면의 수가 같다[^1].

크기 $k$ 인 $S$ 의 $f_S$ 들은 $\Lambda^kV$ 의 기저이므로, 앞선 것들과 $J_\Delta$ 로 나타낼 수 없는 것만 고르면 몫의 $k$ 차 성분의 기저가 된다. 이 성분은 $\Delta$ 의 크기 $k$ 인 면 $S$ 의 $e_S$ 를 기저로 가지므로 차원이 그 면의 수다.

## 이동성

$\Delta^e$ 는 이동된 복합체이고, $\Delta$ 가 이동된 복합체이면 $\Delta^e=\Delta$ 다. $\Delta\subseteq\Gamma$ 이면 $\Delta^e\subseteq\Gamma^e$ 다[^1].

$f_1,\dots,f_n$ 이 일반적이므로 $f_j$ 를 $f_j+cf_i$ ($i\lt j$) 로 바꾸어도 $\Delta^e$ 가 바뀌지 않는다는 것에서 이동성이 나온다. 결과는 꼭짓점에 번호를 매기는 방식과 일반적인 기저의 선택에 따르지 않는다.

## Betti 수의 보존

Kalai 는 모든 $k\ge 1$ 에서 다음 식이 성립함을 보였다[^1].

$$
\tilde\beta_{k-1}(\Delta)=\char35{}\lbrace S\in\Delta^e : \vert S\vert=k,\thickspace 1\notin S,\thickspace S\cup\lbrace 1\rbrace\notin\Delta^e\rbrace
$$

이동된 복합체 $\Gamma$ 에서 이 수가 $\tilde\beta_{k-1}(\Gamma)$ 와 같다는 것은 다음 셈에서 나온다. $S\cup\lbrace 1\rbrace$ 이 면인 $S$ 를 모두 모으면 꼭짓점 $1$ 을 꼭대기로 하는 뿔이 되어 호몰로지가 없다. 나머지 면 $S$ 의 한 원소 $s$ 를 빼고 $1$ 을 넣은 집합은 $S$ 보다 앞서므로 면이다. 그래서 $S$ 의 경계는 모두 뿔 안에 있고, $S$ 하나가 구면 하나를 더한다.

그 결과 $\Delta$ 와 $\Delta^e$ 의 환원 Betti 수가 같고, 직관 절의 두 그래프가 서로 다른 이동된 복합체로 가는 것도 이 정리에서 나온다.

## 대칭 대수적 이동

외대수 대신 다항식환을 쓰는 판본이 있다. [Stanley–Reisner 환](stanley-reisner-rings.md)의 이데알의 [일반 초기 이데알](generic-initial-ideals.md)을 역사전식 순서로 잡고, 단항식을 제곱 인수가 없는 단항식으로 바꾸는 조작으로 이동된 복합체 $\Delta^s$ 를 얻는다. 이것을 **대칭 대수적 이동(symmetric algebraic shifting)** 이라 한다. $\Delta^s$ 도 면의 수와 환원 Betti 수를 보존한다[^2].

# 활용

- 면의 수와 Betti 수의 관계. Björner–Kalai 는 Betti 수의 보존을 써서 단체 복합체의 면의 수와 환원 Betti 수로 나올 수 있는 수열의 쌍을 부등식으로 완전히 특징지었다[^3]. 이동된 복합체에서는 두 수열을 위 정리의 셈으로 함께 다룰 수 있다.
- Kruskal–Katona 정리. 면의 수가 같은 이동된 복합체가 있으므로 면의 수의 조건은 이동된 복합체에서 확인하면 된다. 대수적 이동은 압축과 달리 순서의 선택 없이 이동된 복합체를 하나로 정한다.
- [g 정리](g-theorem.md). 대칭 대수적 이동은 일반 초기 이데알을 거치므로 Stanley–Reisner 환의 성질을 이동된 복합체의 셈으로 옮긴다. 단체 다면체 경계의 g 정리에 쓰는 Lefschetz 성질은 대칭 대수적 이동의 면에 대한 조건으로 다시 적을 수 있다[^1].

[^1]: G. Kalai, *Algebraic shifting*, in Computational Commutative Algebra and Combinatorics, Adv. Stud. Pure Math. **33** (2002), 121–163.

[^2]: A. Aramova, J. Herzog, T. Hibi, *Shifting operations and graded Betti numbers*, J. Algebraic Combin. **12** (2000), 207–222.

[^3]: A. Björner, G. Kalai, *An extended Euler–Poincaré theorem*, Acta Math. **161** (1988), 279–303.

# 연관 문서

## 선수지식

- [Kruskal–Katona 정리](kruskal-katona-theorem.md)
- [외대수](exterior-algebra.md)
- [단체 호몰로지](homology.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #algebraic_topology #algebra #ring_theory
