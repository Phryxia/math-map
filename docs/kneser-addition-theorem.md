# Kneser 덧셈 정리

# 개요

**Kneser 덧셈 정리(Kneser's addition theorem)** 는 두 집합의 원소를 하나씩 골라 더한 값들의 모임이 얼마나 작아질 수 있는지를 Abel 군에서 정하는 정리다. 시계처럼 $10$ 에서 $0$ 으로 돌아가는 덧셈에서 $\lbrace 0,1,5,6\rbrace$ 과 $\lbrace 0,5\rbrace$ 의 원소를 더하면 값이 다시 $\lbrace 0,1,5,6\rbrace$ 네 개뿐이어서, 소수 칸의 시계에서 성립하던 하한 $4+2-1=5$ 가 깨진다. Kneser 정리는 이렇게 하한이 깨지는 원인이 더한 결과를 그대로 두는 부분군 하나뿐임을 보이고, 그 부분군의 크기로 하한을 고쳐 적는다.

# 직관

정수에서 $\lbrace 0,1,2\rbrace$ 와 $\lbrace 0,1\rbrace$ 의 원소를 하나씩 더하면 $\lbrace 0,1,2,3\rbrace$ 이 나온다. 원소가 $3$ 개와 $2$ 개인 두 집합에서 합은 적어도 $3+2-1=4$ 개 나오고, 이 예가 그 최소다. 칸이 소수 $p$ 개인 시계의 덧셈에서도 [조합적 영점 정리](combinatorial-nullstellensatz.md)의 Cauchy–Davenport 정리가 같은 하한을 준다. 합이 시계 전체가 되는 경우만 예외다.

칸이 $10$ 개인 시계에서 $A=\lbrace 0,1,5,6\rbrace$, $B=\lbrace 0,5\rbrace$ 의 원소를 하나씩 더한다. $B$ 의 $0$ 을 더하면 $A$ 그대로이고, $5$ 를 더하면 $\lbrace 5,6,0,1\rbrace$ 이라 다시 $A$ 다. 합은 $A$ 의 네 원소뿐이고 하한 $4+2-1=5$ 보다 하나 적다.

하한이 깨진 것은 $A$ 가 $5$ 를 더해도 변하지 않기 때문이다. $\lbrace 0,5\rbrace$ 는 $10$ 칸 시계의 부분군이고, $A$ 는 이 부분군을 두 번 옮긴 $\lbrace 0,5\rbrace$ 와 $\lbrace 1,6\rbrace$ 으로 이루어진다. 합을 칸 하나하나가 아니라 $\lbrace 0,5\rbrace$ 를 옮긴 덩어리 단위로 세면, $A$ 는 덩어리 $2$ 개, $B$ 는 덩어리 $1$ 개, 합은 덩어리 $2$ 개라서 덩어리 수로는 하한 $2+1-1=2$ 가 그대로 성립한다.

# 정의

## 합집합

Abel 군 $G$ 의 부분집합 $A, B$ 의 **합집합(sumset)** 은 다음 집합이다.

$$
A+B=\lbrace a+b : a\in A,\thinspace b\in B\rbrace
$$

$A$ 와 원소 하나짜리 집합 $\lbrace g\rbrace$ 의 합 $A+\lbrace g\rbrace$ 은 $A+g$ 로 쓰고, $A$ 를 $g$ 만큼 옮긴 것이라 한다.

예. 직관 절의 $10$ 칸 시계는 $G=\mathbb Z/10\mathbb Z$ 이고, $\lbrace 0,1,5,6\rbrace+\lbrace 0,5\rbrace=\lbrace 0,1,5,6\rbrace$ 이다.

## 안정자와 주기

부분집합 $S\subseteq G$ 의 **안정자(stabilizer)** 는 $S$ 를 옮겨도 $S$ 그대로인 원소 전체다.

$$
H(S)=\lbrace g\in G : S+g=S\rbrace
$$

$H(S)$ 는 $G$ 의 부분군이다. [군 작용](group-actions.md)의 말로는 $G$ 가 부분집합들에 옮기기로 작용할 때 $S$ 의 안정자다. $H(S)$ 가 $\lbrace 0\rbrace$ 이 아니면 $S$ 를 **주기적(periodic)** 이라 한다. $S+H(S)=S$ 이므로 주기적인 집합은 $H(S)$ 의 잉여류(coset)들의 합집합이다.

예. $H(\lbrace 0,1,5,6\rbrace)=\lbrace 0,5\rbrace$ 이고, $\lbrace 0,1,5,6\rbrace$ 은 잉여류 $\lbrace 0,5\rbrace$ 와 $\lbrace 1,6\rbrace$ 의 합집합이다. $\lbrace 0,1,2\rbrace$ 의 안정자는 $\lbrace 0\rbrace$ 이다.

# 성질

## Kneser 정리

정리. Abel 군 $G$ 의 공집합이 아닌 유한 부분집합 $A, B$ 와 $H=H(A+B)$ 에 대해 다음이 성립한다[^1].

$$
\lvert A+B\rvert\ge\lvert A+H\rvert+\lvert B+H\rvert-\lvert H\rvert
$$

$A+H$ 와 $B+H$ 는 각각 $A$, $B$ 와 만나는 $H$ 의 잉여류를 모두 모은 것이다. $A+B$, $A+H$, $B+H$ 는 모두 $H$ 의 잉여류로 이루어지므로, 양변을 $\lvert H\rvert$ 로 나누면 잉여류 수로 센 Cauchy–Davenport 하한이 된다.

예. $\mathbb Z/10\mathbb Z$ 에서 $A=\lbrace 0,1,5,6\rbrace$, $B=\lbrace 0,1\rbrace$ 이면 $A+B=\lbrace 0,1,2,5,6,7\rbrace$ 이고 $H=\lbrace 0,5\rbrace$ 다. $A+H=A$, $B+H=\lbrace 0,1,5,6\rbrace$ 이므로 하한은 $4+4-2=6$ 이고 등호가 성립한다.

증명의 요지. $\lvert B\rvert$ 에 대한 귀납법이다. 원소 $e$ 를 골라 $A$ 와 $B$ 를 다음 두 집합의 쌍으로 바꾸는 것을 Dyson $e$-변환(Dyson e-transform)이라 한다.

$$
A(e)=A\cup(B+e)
$$

$$
B(e)=B\cap(A-e)
$$

$B(e)$ 를 $e$ 만큼 옮기면 $A\cap(B+e)$ 이므로 $\lvert A(e)\rvert+\lvert B(e)\rvert=\lvert A\rvert+\lvert B\rvert$ 이고, $A(e)+B(e)\subseteq A+B$ 다. $e\in A-B$ 이면 $B(e)$ 는 공집합이 아니고, $B(e)$ 가 $B$ 보다 작으면 귀납 가정을 쓴다. 모든 $e\in A-B$ 에서 $B(e)=B$ 이면 $B-B\subseteq H(A)\subseteq H$ 가 되어 부등식이 바로 나온다. 귀납 가정이 주는 안정자 $H(A(e)+B(e))$ 가 $H$ 와 다른 경우를 처리하는 것이 증명의 어려운 부분이다[^2].

## 따름 정리

- $\lvert A+H\rvert\ge\lvert A\rvert$ 이므로 $\lvert A+B\rvert\ge\lvert A\rvert+\lvert B\rvert-\lvert H\rvert$ 다. 그러므로 $\lvert A+B\rvert\le\lvert A\rvert+\lvert B\rvert-2$ 이면 $A+B$ 는 주기적이다.
- $G=\mathbb Z/p\mathbb Z$ 이고 $p$ 가 소수이면 부분군은 $\lbrace 0\rbrace$ 과 $G$ 뿐이다. $H=\lbrace 0\rbrace$ 이면 $\lvert A+B\rvert\ge\lvert A\rvert+\lvert B\rvert-1$ 이고, $H=G$ 이면 $A+B=G$ 다. 이것이 Cauchy–Davenport 정리다.
- $\mathbb Z$ 나 $\mathbb Z^d$ 처럼 $\lbrace 0\rbrace$ 밖의 유한 부분군이 없는 Abel 군에서는 유한 집합의 안정자가 $\lbrace 0\rbrace$ 이므로 $\lvert A+B\rvert\ge\lvert A\rvert+\lvert B\rvert-1$ 이다.
- $A$ 를 $h$ 번 더한 $hA$ 와 $H=H(hA)$ 에 대해 정리를 거듭 쓰면 다음이 나온다[^2].

$$
\lvert hA\rvert\ge h\lvert A+H\rvert-(h-1)\lvert H\rvert
$$

## 등호에 가까운 경우

$\mathbb Z/p\mathbb Z$ 에서 $\lvert A\rvert,\lvert B\rvert\ge 2$ 이고 $\lvert A+B\rvert=\lvert A\rvert+\lvert B\rvert-1\le p-2$ 이면, $A$ 와 $B$ 는 공차가 같은 등차수열이다. 이를 Vosper 정리(Vosper's theorem)라 한다[^3]. 일반 Abel 군에서 $\lvert A+B\rvert\le\lvert A\rvert+\lvert B\rvert-1$ 인 쌍의 구조는 Kemperman 구조 정리(Kemperman structure theorem)가 정한다[^4].

# 활용

- 영합 문제. [Davenport 상수](davenport-constant.md)처럼 원소열 $g_1,\dots,g_n$ 의 부분합을 다루는 문제에서, 처음 $k$ 항의 부분합과 $0$ 을 모은 집합 $\Sigma_k$ 는 $\Sigma_{k-1}+\lbrace 0,g_k\rbrace$ 다. Kneser 정리를 $B=\lbrace 0,g_k\rbrace$ 에 쓰면 $\Sigma_k$ 가 주기적이지 않은 한 원소 수가 $1$ 이상 늘어난다. 원소 수가 늘지 않는 단계에서는 $\Sigma_k$ 가 $\lbrace 0\rbrace$ 이 아닌 부분군의 잉여류들의 합집합이다.
- 덧셈 조합론. [Freiman 정리](freiman-theorem.md)가 다루는 합집합이 작은 집합의 구조 문제에서, Kneser 정리는 $\lvert A+B\rvert$ 가 $\lvert A\rvert+\lvert B\rvert$ 보다 작은 경우가 부분군의 잉여류 때문에만 생긴다는 것을 보인다.
- 밀도. Kneser 는 이 정리를 양의 정수 집합의 하부 점근 밀도(lower asymptotic density)에 대한 합집합의 밀도 하한으로 처음 증명했다[^1].

[^1]: M. Kneser, "Abschätzung der asymptotischen Dichte von Summenmengen", Mathematische Zeitschrift 58 (1953), 459–484.
[^2]: M. B. Nathanson, *Additive Number Theory: Inverse Problems and the Geometry of Sumsets*, Graduate Texts in Mathematics 165, Springer (1996), 4장.
[^3]: A. G. Vosper, "The critical pairs of subsets of a group of prime order", Journal of the London Mathematical Society 31 (1956), 200–205.
[^4]: J. H. B. Kemperman, "On small sumsets in an abelian group", Acta Mathematica 103 (1960), 63–88.

# 연관 문서

## 선수지식

- [조합적 영점 정리](combinatorial-nullstellensatz.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #number_theory #group_theory
