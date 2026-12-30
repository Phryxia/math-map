# Lawvere 고정점 정리

# 개요

**Lawvere 고정점 정리(Lawvere's fixed-point theorem)** 는 [데카르트 닫힌 범주](cartesian-closed-categories.md)에서 대상 $A$ 가 $A$ 에서 $Y$ 로 가는 사상들을 모두 이름 붙일 수 있으면 $Y$ 의 모든 자기사상이 고정점을 가진다는 정리다[^1]. 집합 $\mathbb N$ 의 부분집합을 번호 붙여 모두 나열할 수 없다는 Cantor 정리([기수](cardinality.md)), Russell 역설, 정지 문제의 결정 불가능성은 모두 "목록의 대각선을 뒤집으면 목록에 없는 것이 나온다" 는 같은 논법으로 증명된다. 이 정리는 그 논법을 사상의 합성만으로 적어, 뒤집는 연산에 고정점이 없다는 사실 하나에서 각 결론을 끌어낸다[^2].

# 직관

집합 $A=\lbrace 1,2,3\rbrace$ 의 부분집합 셋을 다음처럼 번호 붙였다고 하자.

$$
S_1=\lbrace 1,2\rbrace,\qquad S_2=\varnothing,\qquad S_3=\lbrace 2,3\rbrace
$$

$n\notin S_n$ 인 $n$ 들을 모은 집합 $G$ 를 만든다. $1\in S_1$, $2\notin S_2$, $3\in S_3$ 이므로 $G=\lbrace 2\rbrace$ 다. $G$ 는 $S_1$ 과 원소 $1$ 에서, $S_2$ 와 원소 $2$ 에서, $S_3$ 과 원소 $3$ 에서 다르므로 목록에 없다. 번호 $t$ 의 집합과 원소 $t$ 에서 일부러 다르게 만들었기 때문이다.

이 논법을 값으로 적는다. $f(t,m)$ 을 $m\in S_t$ 이면 $1$, 아니면 $0$ 으로 두면 번호 $t$ 의 집합은 함수 $f(t,-)$ 다. $G$ 의 특성함수는 $g(m)=\alpha(f(m,m))$ 이고, $\alpha$ 는 $0$ 과 $1$ 을 맞바꾸는 함수다.

$g$ 가 목록에 있어 어떤 $t$ 에서 $g=f(t,-)$ 라고 해 보자. $m=t$ 를 넣으면 다음이 나온다.

$$
f(t,t)=g(t)=\alpha(f(t,t))
$$

곧 $f(t,t)$ 가 $\alpha$ 의 고정점이다. $\alpha$ 는 고정점이 없으므로 $g$ 는 목록에 없다. 이 계산은 $\alpha$ 가 맞바꾸기라는 사실을 끝에서만 쓴다. $\alpha$ 를 아무 함수 $Y\to Y$ 로 바꿔도 "모든 함수가 목록에 있으면 $\alpha$ 는 고정점을 가진다" 가 성립하고, 이것이 정리의 내용이다.

# 정의

## 집합에서의 진술

집합 $A$, $Y$ 와 함수 $f:A\times A\to Y$ 가 있다. 함수 $g:A\to Y$ 가 어떤 $t\in A$ 에 대해 $g=f(t,-)$ 이면 $g$ 를 $f$ 로 **표현 가능(representable)** 하다고 한다.

정리(집합 판). $A\to Y$ 인 모든 함수가 $f$ 로 표현 가능하면 모든 함수 $\alpha:Y\to Y$ 는 고정점, 곧 $\alpha(y)=y$ 인 $y$ 를 가진다[^2].

직관 절의 $f$ 에서 함수 $A\to\lbrace 0,1\rbrace$ 는 $2^3=8$ 개인데 $f$ 로 표현 가능한 것은 셋뿐이므로 가정이 깨지고, 실제로 맞바꾸기 $\alpha$ 는 고정점이 없다.

## 데카르트 닫힌 범주에서의 진술

데카르트 닫힌 범주에서 종대상 $1$ 에서 대상 $A$ 로 가는 사상 $a:1\to A$ 를 $A$ 의 점(point)이라 한다. $\mathbf{Set}$ 에서 점은 원소와 같다. 점 $x$, $a$ 와 곱의 보편 성질로 만든 사상을 $\langle a,x\rangle:1\to A\times A$ 로 쓴다.

사상 $f:A\times A\to Y$ 가 다음을 만족하면 $f$ 를 **약한 점 전사(weakly point-surjective)** 라 한다. 모든 사상 $g:A\to Y$ 에 대해 점 $a:1\to A$ 가 있어, 모든 점 $x:1\to A$ 에서 $g\circ x=f\circ\langle a,x\rangle$ 다. 커링 $\lambda f:A\to Y^A$ 로 말하면, $A$ 의 점 $a$ 가 $g$ 의 이름 노릇을 한다는 조건이다.

정리. 데카르트 닫힌 범주에서 약한 점 전사 사상 $f:A\times A\to Y$ 가 있으면, 모든 사상 $\alpha:Y\to Y$ 는 고정점, 곧 $\alpha\circ y=y$ 인 점 $y:1\to Y$ 를 가진다[^1].

$\mathbf{Set}$ 에서 점은 원소이고 $f\circ\langle a,x\rangle$ 는 $f(a,x)$ 이므로, 이 진술은 집합 판과 같다.

# 성질

## 증명

대각 사상 $\Delta=\langle\mathrm{id}\_A,\mathrm{id}\_A\rangle:A\to A\times A$ 를 쓴다. $\mathbf{Set}$ 에서 $\Delta(m)=(m,m)$ 이다.

$g=\alpha\circ f\circ\Delta:A\to Y$ 로 둔다. 직관 절의 $g(m)=\alpha(f(m,m))$ 이다. $f$ 가 약한 점 전사이므로 점 $a$ 가 있어 모든 점 $x$ 에서 $g\circ x=f\circ\langle a,x\rangle$ 다. $x=a$ 를 넣으면 $\langle a,a\rangle=\Delta\circ a$ 이므로 다음이 나온다.

$$
\alpha\circ f\circ\Delta\circ a=g\circ a=f\circ\Delta\circ a
$$

$y=f\circ\Delta\circ a$ 로 두면 $\alpha\circ y=y$ 다. ∎

증명은 $f$ 와 $\alpha$ 의 합성, 대각 사상, 점 하나만 쓴다. 집합의 원소나 부정이 무엇인지는 쓰지 않는다.

## 대우와 Cantor 정리

정리의 대우는 다음이다. $Y$ 에 고정점 없는 자기사상이 있으면, 어떤 $A$ 와 $f:A\times A\to Y$ 도 약한 점 전사가 아니다.

$\mathbf{Set}$ 에서 $Y$ 가 원소를 둘 이상 가지면 고정점 없는 함수가 있다. 서로 다른 $y_0$, $y_1$ 을 골라 $y_0$ 은 $y_1$ 로, 나머지는 모두 $y_0$ 으로 보내면 된다. 그래서 어떤 집합 $A$ 에서도 $A$ 에서 $Y^A$ 로 가는 전사가 없다. $Y=\lbrace 0,1\rbrace$ 이면 $Y^A$ 는 $A$ 의 부분집합들과 같으므로 $A$ 에서 멱집합으로 가는 전사가 없고, 이것이 Cantor 정리다[^2].

## 같은 도식의 다른 예

Yanofsky 는 여러 역설과 불가능성 정리를 같은 도식으로 적었다[^2].

- Russell 역설. $f(s,t)$ 를 $s\in t$ 이면 $1$, 아니면 $0$ 으로 두고 $\alpha$ 를 맞바꾸기로 두면, 대각선 $g$ 는 자기 자신을 원소로 갖지 않는 집합들의 특성함수다. 이 모임이 집합 $t$ 라면 $t$ 가 $\alpha$ 의 고정점을 주므로, 이 모임은 집합이 아니다.
- [정지 문제](halting-problem.md). 프로그램 $p$ 가 입력 $x$ 에서 멈추면 $1$, 아니면 $0$ 을 주는 함수를 $f(p,x)$ 로 두고, $\alpha(0)=1$ 이고 $\alpha(1)$ 은 정의되지 않는 부분 함수를 쓴다. $f$ 를 계산하는 프로그램이 있다면 대각선 $g$ 도 프로그램 $\ulcorner g\urcorner$ 이 되고, $f(\ulcorner g\urcorner,\ulcorner g\urcorner)$ 가 $1$ 인 것과 $0$ 인 것이 동치가 되어 모순이다.
- [Gödel 불완전성 정리](godel-incompleteness.md)의 대각선 보조정리. 이 경우는 고정점이 있다는 쪽을 쓴다. 논리식마다 그 논리식의 부호를 넣은 문장과 동치인 문장, 곧 고정점이 있다.

## 고정점이 있다는 쪽

정리의 결론을 그대로 쓰는 예도 있다. 대상 $D$ 가 $D^D$ 와 동형이면, 동형 $\varphi:D\to D^D$ 를 커링 전으로 되돌린 $f:D\times D\to D$ 가 약한 점 전사다. 사상 $g:D\to D$ 마다 그 이름인 $D^D$ 의 점이 있고, $\varphi$ 의 역으로 그것을 $D$ 의 점으로 옮길 수 있기 때문이다. 그래서 $D$ 의 모든 자기사상이 고정점을 가진다. [Scott 의 D∞ 모형](scott-d-infinity.md)은 이런 $D$ 를 완비 부분순서의 범주에서 만들고, 이 사실은 [Lambda calculus](lambda-calculus.md)에서 모든 항이 고정점 combinator 로 고정점을 가진다는 것과 맞물린다.

# 활용

- 불가능성 증명의 틀. 어떤 대상이 자기에서 나가는 사상을 모두 이름 붙일 수 있는지 물을 때, 값의 대상에 고정점 없는 자기사상이 하나만 있으면 답은 "없다" 다. 대각선 논법을 매번 새로 짜지 않고 이 대우 하나로 끝낸다.
- 역설의 분류. 고정점 없는 자기사상을 찾는 쪽(Cantor, Russell)과 고정점이 있다는 결론을 쓰는 쪽(대각선 보조정리, 고정점 combinator)이 한 정리의 두 방향으로 나뉜다[^2].

[^1]: Lawvere's fixed-point theorem, Wikipedia. https://en.wikipedia.org/wiki/Lawvere%27s_fixed-point_theorem
[^2]: N. S. Yanofsky, "A Universal Approach to Self-Referential Paradoxes, Incompleteness and Fixed Points", *The Bulletin of Symbolic Logic* 9 (2003), 362–386, arXiv:math/0305282, DOI 10.2178/bsl/1058448677.

# 연관 문서

## 선수지식

- [데카르트 닫힌 범주](cartesian-closed-categories.md)
- [기수](cardinality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #logic #set_theory
