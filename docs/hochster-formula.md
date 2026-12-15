# Hochster 공식

# 개요

**Hochster 공식(Hochster's formula)** 은 단체 복합체의 [Stanley–Reisner 환](stanley-reisner-rings.md)의 자유 분해에 각 차수의 생성원이 몇 개 필요한지를, 복합체를 꼭짓점 일부로 제한한 조각들의 구멍 수로 적는 공식이다. 선분 둘이 떨어져 있는 복합체의 아이디얼은 2 차 단항식 넷으로 생성되고, 그 사이의 관계와 관계 사이의 관계를 손으로 찾으려면 핵을 차례로 계산해야 한다.

Hochster 공식은 이 계산을 꼭짓점 부분집합마다 제한한 복합체가 몇 조각으로 끊어지는지, 어떤 고리가 남는지를 세는 일로 바꾼다.

# 직관

꼭짓점 $1,2,3,4$ 와 변 $12$, $34$ 로 된 복합체 $\Delta$ 를 잡는다. 면이 아닌 최소 집합은 $13,14,23,24$ 이므로 $S=k\lbrack x_1,\dots,x_4\rbrack$ 에서 다음 아이디얼이 나온다.

$$
I_\Delta=(x_1x_3,\thinspace x_1x_4,\thinspace x_2x_3,\thinspace x_2x_4)
$$

생성원 $x_1x_3$ 은 꼭짓점 $\lbrace 1,3\rbrace$ 에 대응하고, $\Delta$ 를 이 두 꼭짓점으로 제한하면 이어지지 않은 점 둘이 남는다. $\lbrace 1,2\rbrace$ 와 $\lbrace 3,4\rbrace$ 로 제한하면 변 하나가 남아 이어져 있고, 이 두 쌍에는 생성원이 없다. 그래서 2 차 생성원의 수 $4$ 는 제한하면 두 조각으로 끊어지는 두 점 집합의 수다.

생성원 사이에는 다음 관계가 있다.

$$
x_2\cdot(x_1x_3)-x_1\cdot(x_2x_3)=0
$$

이 관계는 3 차이고 꼭짓점 $\lbrace 1,2,3\rbrace$ 을 쓴다. 이 셋으로 제한하면 변 $12$ 와 점 $3$ 으로 끊어지고, 세 점 집합 넷이 모두 이렇게 끊어져 3 차 관계가 $4$ 개 나온다. 꼭짓점 넷 전체로는 두 변으로 끊어지고, 관계 사이의 4 차 관계가 하나 나온다. 이 셈을 모으면 다음 자유 분해가 나온다.

$$
0\longrightarrow S(-4)\longrightarrow S(-3)^4\longrightarrow S(-2)^4\longrightarrow S\longrightarrow S/I_\Delta\longrightarrow 0
$$

# 정의

## 제한 복합체

단체 복합체, 면, Stanley–Reisner 아이디얼 $I_\Delta$ 의 정의와 기호는 Stanley–Reisner 환 문서의 것을 쓴다. 꼭짓점 집합 $V=\lbrace 1,\dots,n\rbrace$ 의 각 원소가 $\Delta$ 의 면이라고 둔다. $W\subseteq V$ 에 대해 다음 복합체를 $W$ 에 대한 **제한 복합체(induced subcomplex)** 라 한다.

$$
\Delta_W=\lbrace F\in\Delta:\thinspace F\subseteq W\rbrace
$$

직관 절의 $\Delta$ 에서 $\Delta_{\lbrace 1,2,3\rbrace}$ 은 변 $12$ 와 점 $3$ 이고, $\Delta_{\lbrace 1,3\rbrace}$ 은 점 $1$ 과 점 $3$ 이다.

## 축약 호몰로지

$\Delta$ 의 체 $k$ 계수 **축약 호몰로지(reduced homology)** $\tilde H_i(\Delta;k)$ 는 [단체 호몰로지](homology.md)의 사슬 복합체에 공집합 면에 대응하는 차원 $-1$ 의 성분 $k$ 를 더해 계산한 호몰로지다. 공집합이 아닌 복합체에서 $\dim\tilde H_0$ 은 연결 성분의 수에서 $1$ 을 뺀 값이고, $i\ge1$ 이면 $\tilde H_i=H_i$ 다. 공집합 하나로 된 복합체 $\lbrace\varnothing\rbrace$ 은 $\tilde H_{-1}=k$ 이고 나머지가 $0$ 이다.

$\Delta_{\lbrace 1,3\rbrace}$ 은 성분이 둘이므로 $\dim\tilde H_0=1$ 이고, 변 하나로 된 $\Delta_{\lbrace 1,2\rbrace}$ 은 $\tilde H_0=0$ 이다.

## Betti 수

$\beta_{i,j}$ 는 [Hilbert syzygy 정리](hilbert-syzygy-theorem.md) 문서의 차수를 매긴 Betti 수, 곧 $S/I_\Delta$ 의 최소 자유 분해의 $i$ 번째 항에 놓인 $S(-j)$ 의 개수다. 직관 절에서 $\beta_{0,0}=1$, $\beta_{1,2}=4$, $\beta_{2,3}=4$, $\beta_{3,4}=1$ 이고 나머지는 $0$ 이다.

# 성질

## Hochster 공식

Hochster 는 모든 $i,j\ge0$ 에서 다음 식이 성립함을 보였다[^1].

$$
\beta_{i,j}(S/I_\Delta)=\sum_{W\subseteq V,\thinspace\vert W\vert=j}\dim_k\tilde H_{j-i-1}(\Delta_W;k)
$$

직관 절의 셈이 이 식이다. $i=1$, $j=2$ 이면 $\tilde H_0$ 을 두 점 집합마다 더하고, $i=3$, $j=4$ 이면 $\Delta$ 자신의 $\tilde H_0$ 하나다. $i=j=0$ 이면 $W=\varnothing$ 에서 $\Delta_W$ 가 $\lbrace\varnothing\rbrace$ 이고, 그 $\tilde H_{-1}=k$ 가 $\beta_{0,0}=1$ 을 준다.

다변수 차수로는 더 세밀하게 적을 수 있다. $W$ 의 원소 $v$ 마다 $x_v$ 를 모두 곱한 제곱 인수 없는 단항식을 $x_W$ 라 하자. $x_W$ 의 차수에 놓인 $i$ 번째 Betti 수는 $\Delta_W$ 의 $\vert W\vert-i-1$ 차 축약 호몰로지의 차원이고, 제곱 인수가 있는 차수의 Betti 수는 $0$ 이다.

## Koszul 복합체에 의한 증명

$\beta_{i,j}$ 는 $\mathrm{Tor}^S_i(S/I_\Delta,k)$ 의 차수 $j$ 성분의 차원이고, [유도 함자](derived-functors.md) $\mathrm{Tor}$ 는 어느 쪽 인자를 분해해도 같다. $k$ 를 [Koszul 복합체](koszul-complex.md) $K_\bullet(x_1,\dots,x_n)$ 로 분해하면 $K_\bullet\otimes S/I_\Delta$ 의 호몰로지가 $\beta$ 를 준다.

이 복합체의 다변수 차수 $x_W$ 부분은 $U\subseteq W$, $\vert U\vert=i$ 인 $e_U\otimes x_{W\setminus U}$ 들이 생성한다. $x_{W\setminus U}$ 가 $S/I_\Delta$ 에서 $0$ 이 아닌 것은 $W\setminus U$ 가 면인 것과 동치이므로, 기저를 $\Delta_W$ 의 크기 $\vert W\vert-i$ 인 면과 맞출 수 있다. 미분은 면에 꼭짓점 하나를 더하는 사상이 되므로, 이 부분은 $\Delta_W$ 의 축약 코사슬 복합체를 거꾸로 놓은 것과 같다.

## 체에 따른 차이

Betti 수는 체 $k$ 의 표수에 따라 달라질 수 있다. 꼭짓점 $6$ 개로 실사영평면을 삼각분할한 복합체는 $\tilde H_1(\Delta;\mathbb F_2)=\mathbb F_2$ 이고 표수 $0$ 인 체 위에서는 모든 축약 호몰로지가 $0$ 이다. 그래서 $W=V$ 에서 $\beta_{4,6}$ 이 표수 $2$ 에서만 $0$ 이 아니고, $S/I_\Delta$ 는 표수 $2$ 가 아닐 때만 [Cohen–Macaulay 환](cohen-macaulay-rings.md)이다[^2].

## Eagon–Reiner 정리

$\Delta$ 의 **Alexander 쌍대(Alexander dual)** 는 면이 아닌 집합의 여집합을 모두 모은 다음 복합체다.

$$
\Delta^\vee=\lbrace V\setminus G:\thinspace G\notin\Delta\rbrace
$$

Eagon 과 Reiner 는 $\Delta$ 가 $k$ 위의 Cohen–Macaulay 복합체인 것이 $I_{\Delta^\vee}$ 의 최소 자유 분해가 선형인 것과 동치임을 보였다. 분해가 선형이라는 것은 $i\ge1$ 에서 $\beta_{i,j}(S/I_{\Delta^\vee})$ 가 $j=i+c-1$ 에서만 $0$ 이 아니라는 뜻이고, $c$ 는 $I_{\Delta^\vee}$ 의 생성원의 차수다. 이것을 **Eagon–Reiner 정리(Eagon–Reiner theorem)** 라 한다[^3].

증명은 Hochster 공식의 양변을 [Alexander 쌍대성](alexander-duality.md)으로 옮겨, 제한 복합체 $\Delta^\vee_W$ 의 호몰로지를 $\Delta$ 의 면의 링크의 호몰로지로 바꾼 뒤 Stanley–Reisner 환 문서의 Reisner 판정법(Reisner's criterion)과 맞춘다.

# 활용

- Fröberg 정리(Fröberg's theorem). 2 차 단항식으로 생성되는 $I_\Delta$ 는 그래프 $G$ 의 이웃하지 않은 꼭짓점 쌍의 아이디얼로 볼 수 있다. Fröberg 는 Hochster 공식으로 이 아이디얼의 분해가 선형인 것이 $G$ 가 [현 그래프](chordal-graphs.md)인 것과 동치임을 보였다[^4].
- Hilbert 급수. $(-1)^i\beta_{i,j}t^j$ 를 모든 $i,j$ 에 대해 더한 식이 Hilbert 급수의 분자이므로, Hochster 공식의 교대합은 Stanley–Reisner 환 문서의 h 벡터 식과 같아진다. 직관 절에서는 다음 식이 나오고 h 벡터 $(1,2,-1)$ 을 읽을 수 있다.

$$
1-4t^2+4t^3-t^4=(1-t)^2(1+2t-t^2)
$$

- 사영 차원. $\mathrm{pd}\thinspace S/I_\Delta$ 는 $\Delta_W$ 의 $\vert W\vert-i-1$ 차 축약 호몰로지가 $0$ 이 아닌 $W$ 가 있는 가장 큰 $i$ 다. 직관 절에서는 $3$ 이고, Auslander–Buchsbaum 공식으로 깊이가 $4-3=1$ 로 [Krull 차원](krull-dimension.md) $2$ 보다 작아 Cohen–Macaulay 가 아니다.

[^1]: M. Hochster, "Cohen–Macaulay rings, combinatorics, and simplicial complexes", in *Ring Theory II*, Marcel Dekker, 1977, 171–223.
[^2]: W. Bruns, J. Herzog, *Cohen–Macaulay Rings*, revised ed., Cambridge Studies in Advanced Mathematics 39, Cambridge University Press, 1998, 5 장.
[^3]: J. A. Eagon, V. Reiner, "Resolutions of Stanley–Reisner rings and Alexander duality", *Journal of Pure and Applied Algebra* 130 (1998), 265–275.
[^4]: R. Fröberg, "On Stanley–Reisner rings", in *Topics in Algebra*, Banach Center Publications 26, Part 2, PWN, 1990, 57–70.

# 연관 문서

## 선수지식

- [Stanley–Reisner 환](stanley-reisner-rings.md)
- [Hilbert syzygy 정리](hilbert-syzygy-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #ring_theory #algebraic_topology #algebra
