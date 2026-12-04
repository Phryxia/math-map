# Hochster 공식

# 개요

**Hochster 공식(Hochster's formula)** 은 단체 복합체의 [Stanley–Reisner 환](stanley-reisner-rings.md)의 자유 분해에 각 차수의 생성원이 몇 개 필요한지를, 복합체를 꼭짓점 일부로 제한한 조각들의 구멍 수로 적는 공식이다. 선분 둘이 떨어져 있는 복합체의 아이디얼은 2 차 단항식 넷으로 생성되고, 그 사이의 관계와 관계 사이의 관계를 손으로 찾으려면 핵을 차례로 계산해야 한다.

Hochster 공식은 이 계산을 꼭짓점 부분집합마다 제한한 복합체가 몇 조각으로 끊어지는지, 어떤 고리가 남는지를 세는 일로 바꾼다.

# 직관

꼭짓점 $1,2,3,4$ 와 변 $12$, $34$ 로 된 복합체 $\Delta$ 를 잡는다. 면이 아닌 최소 집합은 $13,14,23,24$ 이므로 $S=k\lbrack x\_1,x\_2,x\_3,x\_4\rbrack$ 에서 다음 아이디얼이 나온다.

$$
I\_\Delta=(x\_1x\_3,\thinspace x\_1x\_4,\thinspace x\_2x\_3,\thinspace x\_2x\_4)
$$

생성원 $x\_1x\_3$ 은 꼭짓점 $\lbrace 1,3\rbrace$ 에 대응하고, $\Delta$ 를 이 두 꼭짓점으로 제한하면 이어지지 않은 점 둘이 남는다. $\lbrace 1,2\rbrace$ 와 $\lbrace 3,4\rbrace$ 로 제한하면 변 하나가 남아 이어져 있고, 이 두 쌍에는 생성원이 없다. 그래서 2 차 생성원의 수 $4$ 는 제한하면 두 조각으로 끊어지는 두 점 집합의 수다.

생성원 사이의 관계 $x\_2\cdot(x\_1x\_3)-x\_1\cdot(x\_2x\_3)=0$ 은 3 차이고 꼭짓점 $\lbrace 1,2,3\rbrace$ 을 쓴다. 이 셋으로 제한하면 변 $12$ 와 점 $3$ 으로 끊어지고, 세 점 집합 넷이 모두 이렇게 끊어져 3 차 관계가 $4$ 개 나온다. 꼭짓점 넷 전체로는 두 변으로 끊어지고, 관계 사이의 4 차 관계가 하나 나온다.

$$
0\longrightarrow S(-4)\longrightarrow S(-3)^4\longrightarrow S(-2)^4\longrightarrow S\longrightarrow S/I\_\Delta\longrightarrow 0
$$

# 정의

## 제한 복합체

단체 복합체, 면, Stanley–Reisner 아이디얼 $I\_\Delta$ 의 정의와 기호는 Stanley–Reisner 환 문서의 것을 쓴다. 꼭짓점 집합 $V=\lbrace 1,\dots,n\rbrace$ 의 각 원소가 $\Delta$ 의 면이라고 둔다. $W\subseteq V$ 에 대해 다음 복합체를 $W$ 로의 **제한 복합체(induced subcomplex)** 라 한다.

$$
\Delta\_W=\lbrace F\in\Delta:\thinspace F\subseteq W\rbrace
$$

직관 절의 $\Delta$ 에서 $\Delta\_{\lbrace 1,2,3\rbrace}$ 은 변 $12$ 와 점 $3$ 이고, $\Delta\_{\lbrace 1,3\rbrace}$ 은 점 $1$ 과 점 $3$ 이다.

## 축약 호몰로지

$\Delta$ 의 체 $k$ 계수 **축약 호몰로지(reduced homology)** $\tilde H\_i(\Delta;k)$ 는 [단체 호몰로지](homology.md)의 사슬 복합체에 차원 $-1$ 의 자리 $k$ 를 공집합 면에 대응시켜 붙이고 계산한 호몰로지다. 공집합이 아닌 복합체에서 $\dim\tilde H\_0$ 은 연결 성분의 수에서 $1$ 을 뺀 값이고, $i\ge1$ 이면 $\tilde H\_i=H\_i$ 다. 공집합 하나로 된 복합체 $\lbrace\varnothing\rbrace$ 은 $\tilde H\_{-1}=k$ 이고 나머지가 $0$ 이다.

$\Delta\_{\lbrace 1,3\rbrace}$ 은 성분이 둘이므로 $\dim\tilde H\_0=1$ 이고, 변 하나로 된 $\Delta\_{\lbrace 1,2\rbrace}$ 은 $\tilde H\_0=0$ 이다.

## Betti 수

$\beta\_{i,j}$ 는 [Hilbert syzygy 정리](hilbert-syzygy-theorem.md) 문서의 차수 붙은 Betti 수, 곧 $S/I\_\Delta$ 의 최소 자유 분해의 $i$ 번째 자리에 놓인 $S(-j)$ 의 개수다. 직관 절에서 $\beta\_{0,0}=1$, $\beta\_{1,2}=4$, $\beta\_{2,3}=4$, $\beta\_{3,4}=1$ 이고 나머지는 $0$ 이다.

# 성질

## Hochster 공식

정리. 모든 $i,j\ge0$ 에서 다음이 성립한다[^1].

$$
\beta\_{i,j}(S/I\_\Delta)=\sum\_{W\subseteq V,\thinspace\vert W\vert=j}\dim\_k\tilde H\_{j-i-1}(\Delta\_W;k)
$$

직관 절의 셈이 이 식이다. $i=1$, $j=2$ 이면 $\tilde H\_0$ 을 두 점 집합마다 더하고, $i=3$, $j=4$ 이면 $\Delta$ 자신의 $\tilde H\_0$ 하나다. $i=j=0$ 이면 $W=\varnothing$ 에서 $\tilde H\_{-1}(\lbrace\varnothing\rbrace)=k$ 가 $\beta\_{0,0}=1$ 을 준다.

다변수 차수로는 더 세밀하게 적힌다. 제곱 인수 없는 단항식 $x\_W=\prod\_{v\in W}x\_v$ 의 차수에 놓인 $i$ 번째 Betti 수가 $\dim\tilde H\_{\vert W\vert-i-1}(\Delta\_W;k)$ 이고, 제곱 인수가 있는 차수의 Betti 수는 $0$ 이다.

## Koszul 복합체에 의한 증명

$\beta\_{i,j}$ 는 $\mathrm{Tor}\_i^S(S/I\_\Delta,k)\_j$ 의 차원이고, [유도 함자](derived-functors.md) $\mathrm{Tor}$ 는 어느 쪽 인자를 분해해도 같다. $k$ 를 [Koszul 복합체](koszul-complex.md) $K\_\bullet(x\_1,\dots,x\_n)$ 로 분해하면 $K\_\bullet\otimes S/I\_\Delta$ 의 호몰로지가 $\beta$ 를 준다.

이 복합체의 다변수 차수 $x\_W$ 부분은 $U\subseteq W$, $\vert U\vert=i$ 인 $e\_U\otimes x\_{W\setminus U}$ 로 생성된다. $x\_{W\setminus U}$ 가 $S/I\_\Delta$ 에서 $0$ 이 아닌 것은 $W\setminus U$ 가 면인 것과 동치이므로, 기저를 $\Delta\_W$ 의 크기 $\vert W\vert-i$ 인 면과 맞출 수 있다. 미분은 면에 꼭짓점 하나를 더하는 사상이 되어, 이 부분이 $\Delta\_W$ 의 축약 코사슬 복합체를 거꾸로 놓은 것과 같다.

## 체에 따른 차이

Betti 수는 체 $k$ 의 표수에 따라 달라질 수 있다. 꼭짓점 $6$ 개로 실사영평면을 삼각분할한 복합체는 $\tilde H\_1(\Delta;\mathbb F\_2)=\mathbb F\_2$ 이고 표수 $0$ 인 체 위에서는 모든 축약 호몰로지가 $0$ 이다. 그래서 $W=V$ 에서 $\beta\_{4,6}$ 이 표수 $2$ 에서만 $0$ 이 아니고, $S/I\_\Delta$ 는 표수 $2$ 가 아닐 때만 [Cohen–Macaulay 환](cohen-macaulay-rings.md)이다[^2].

## Eagon–Reiner 정리

$\Delta$ 의 **Alexander 쌍대(Alexander dual)** 는 면이 아닌 집합의 여집합 전체 $\Delta^\vee=\lbrace V\setminus G:\thinspace G\notin\Delta\rbrace$ 다.

정리. $\Delta$ 가 $k$ 위의 Cohen–Macaulay 복합체인 것은 $I\_{\Delta^\vee}$ 의 최소 자유 분해가 선형인 것, 곧 $i\ge1$ 에서 $\beta\_{i,j}(S/I\_{\Delta^\vee})$ 가 $j=i+c-1$ 에서만 $0$ 이 아닌 것과 동치다. 여기서 $c$ 는 $I\_{\Delta^\vee}$ 의 생성원의 차수다. 이것을 **Eagon–Reiner 정리(Eagon–Reiner theorem)** 라 한다[^3].

증명은 Hochster 공식의 양변을 [Alexander 쌍대성](alexander-duality.md)으로 옮겨, 제한 복합체 $\Delta^\vee\_W$ 의 호몰로지를 $\Delta$ 의 면의 링크의 호몰로지로 바꾼 뒤 Stanley–Reisner 환 문서의 Reisner 판정법(Reisner's criterion)과 맞춘다.

# 활용

- Fröberg 정리(Fröberg's theorem). 2 차 단항식으로 생성되는 $I\_\Delta$ 는 그래프 $G$ 의 이웃하지 않은 꼭짓점 쌍의 아이디얼로 볼 수 있다. Hochster 공식으로 이 아이디얼의 분해가 선형인 것은 $G$ 가 [현 그래프](chordal-graphs.md)인 것과 동치다[^4].
- Hilbert 급수. $\sum\_{i,j}(-1)^i\beta\_{i,j}t^j$ 가 Hilbert 급수의 분자이므로, Hochster 공식의 교대합은 Stanley–Reisner 환 문서의 h 벡터 식과 같아진다. 직관 절에서 $1-4t^2+4t^3-t^4=(1-t)^2(1+2t-t^2)$ 이고 h 벡터 $(1,2,-1)$ 이 나온다.
- 사영 차원. $\mathrm{pd}\thinspace S/I\_\Delta$ 는 어떤 $W$ 에서 $\tilde H\_{\vert W\vert-i-1}(\Delta\_W)\ne0$ 인 가장 큰 $i$ 다. 직관 절에서는 $3$ 이고, Auslander–Buchsbaum 공식으로 깊이가 $4-3=1$ 로 [Krull 차원](krull-dimension.md) $2$ 보다 작아 Cohen–Macaulay 가 아니다.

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
