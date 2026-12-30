# o-최소성

# 개요

**o-최소성(o-minimality)** 은 순서가 있는 구조에서 [1차 논리](first-order-logic.md)의 논리식으로 정의할 수 있는 직선 위의 집합이 구간과 점의 유한 합집합뿐이라는 조건이다. [실수](real-numbers.md)체에서 정수 집합 $\mathbb Z$ 처럼 서로 떨어진 점이 무한히 많은 집합은 어떤 논리식으로도 정의되지 않는다. 이 조건 하나에서 정의 가능 집합의 차원, 셀 분해, 연결 성분의 유한성이 나온다. 그래서 o-최소 구조의 정의 가능 집합은 셀이라는 단순한 조각 유한 개로 나뉜다.

# 직관

실수체 $(\mathbb R, +, \cdot, \lt)$ 에서 논리식으로 정의할 수 있는 집합을 모아 본다. $x^2 \lt 2$ 는 열린구간을 주고, $\exists y\thinspace(y^2 = x)$ 는 반직선 $\lbrack 0,\infty)$ 를 준다. 한 변수 다항식의 부호는 근과 근 사이에서 바뀌지 않으므로, 부호 조건을 유한히 결합하면 어느 경우에나 구간과 점의 유한 합집합이 나온다. 한정사가 든 식도 실폐체의 한정사 소거(quantifier elimination)로 한정사가 없는 식, 곧 다항식 부호 조건의 유한 결합으로 바뀐다. 그래서 어느 식이든 구간과 점의 유한 합집합을 정의한다.

정수 집합은 이 방식으로 나오지 않는다. $\mathbb Z$ 는 무한히 많은 점으로 되어 있고 구간을 하나도 포함하지 않으므로 구간과 점의 유한 합집합이 아니다. 한 변수 논리식이 정의하는 집합이 언제나 구간과 점의 유한 합집합이라는 조건이 o-최소성이다.

# 정의

## o-최소 구조

[모형론](model-theory.md)의 구조(structure) $M$ 의 부분집합 $X$ 가 정의 가능(definable)하다는 것은, $M$ 의 원소를 매개변수(parameter)로 넣은 논리식 $\varphi(x)$ 가 있어 $X$ 가 $\varphi(a)$ 가 참인 $a\in M$ 전체라는 뜻이다. 함수는 그래프가 정의 가능할 때 정의 가능 함수라 한다.

끝점 없는 조밀한 선형순서 $\lt$ 를 갖는 구조 $M$ 이 **o-최소(o-minimal)** 라는 것은, $M$ 의 정의 가능한 부분집합이 모두 다음 꼴이라는 뜻이다.

$$
I_1 \cup \dots \cup I_k \cup \lbrace a_1, \dots, a_m\rbrace
$$

$I_j$ 는 끝점이 $M \cup \lbrace \pm\infty\rbrace$ 에 있는 열린구간이다. 이론(theory) $T$ 의 모든 모형(model)이 o-최소이면 $T$ 를 o-최소 이론이라 한다. o-최소 구조의 완전한 이론은 o-최소 이론이다.[^2]

실수체에서 $x(x-1)(x-2)\gt 0$ 이 정의하는 집합은 $(0,1)\cup(2,\infty)$ 이고, $x^2=2$ 가 정의하는 집합은 $\lbrace -\sqrt 2,\sqrt 2\rbrace$ 다. 실수체에 사인함수를 더한 $(\mathbb R,+,\cdot,\lt,\sin)$ 은 o-최소가 아니다. $\sin x=0$ 이 정의하는 집합은 $\pi\mathbb Z$ 이고, $\pi\mathbb Z$ 는 서로 떨어진 점이 무한히 많고 구간을 하나도 포함하지 않으므로 구간과 점의 유한 합집합이 아니다.

## 셀

$M$ 에는 열린구간들로 만든 순서 위상(order topology)을, $M^n$ 에는 그 곱위상을 준다. $M^n$ 의 **셀(cell)** 을 $n$ 에 대한 재귀로 정의한다. $M^1$ 의 셀은 한 점이나 열린구간이다. $C \subseteq M^n$ 이 셀이고 $f, g$ 가 $C$ 위의 정의 가능 [연속함수](continuity.md)이며 $C$ 위에서 $f\lt g$ 일 때 다음이 $M^{n+1}$ 의 셀이다.

$$
\Gamma(f) = \lbrace (x,f(x)) : x \in C\rbrace,
\qquad
(f,g)\_C = \lbrace (x,y) : x \in C,\thinspace f(x) \lt y \lt g(x)\rbrace
$$

$f$ 자리에 $-\infty$ 를, $g$ 자리에 $+\infty$ 를 넣은 $(-\infty,g)\_C$, $(f,+\infty)\_C$, $(-\infty,+\infty)\_C$ 도 셀이다. 재귀의 각 단계에서 열린구간이나 $(f,g)\_C$ 꼴을 쓴 횟수를 셀의 **차원(dimension)** 이라 한다.

실수체에서 $f(x)=\sqrt{1-x^2}$ 는 그래프가 $y\ge 0\wedge x^2+y^2=1$ 로 정의되므로 정의 가능 함수다. $C=(-1,1)$ 위에서 위쪽 반원 $\Gamma(f)$ 는 차원 $1$ 인 셀이고, 열린 원판 $(-f,f)\_C$ 는 차원 $2$ 인 셀이다. 점 $(\pm 1,0)$ 은 차원 $0$ 인 셀이다.

# 성질

## 단조성 정리

단조성 정리(monotonicity theorem). $M$ 이 o-최소이고 $f\colon (a,b) \to M$ 이 정의 가능 함수이면, $(a,b)$ 를 유한 개의 점과 열린구간으로 나누어 각 구간 위에서 $f$ 가 상수이거나 연속인 강한 단조함수(strictly monotone function)가 되게 할 수 있다.[^1]

## 셀 분해 정리

$M$ 의 **셀 분해(cell decomposition)** 는 $M$ 을 점과 열린구간 유한 개로 나눈 것이다. $M^{n+1}$ 의 셀 분해는 $M^n$ 의 셀 분해를 하나 잡고, 그 각 셀 $D$ 위에 정의 가능 연속함수 $\zeta_1\lt\dots\lt\zeta_\ell$ 을 골라, 그 그래프들과 그 사이의 띠로 $D\times M$ 을 나눈 것이다.[^3]

셀 분해 정리(cell decomposition theorem). $M$ 이 o-최소이면 $M^n$ 의 정의 가능 부분집합은 유한 개의 셀로 분할된다. 정의 가능 함수 $f\colon A \to M$ 에 대해서는 $A$ 의 셀 분해를 각 셀 위에서 $f$ 가 연속이 되도록 잡을 수 있다.[^1]

증명은 $n$ 에 대한 귀납이고, 각 $n$ 에서 세 진술을 함께 증명한다.[^3] 첫째는 정의 가능 집합 $A\subseteq M^{n+1}$ 의 올(fiber) $A_x=\lbrace y:(x,y)\in A\rbrace$ 를 이루는 점과 구간의 개수가 $x$ 에 대해 유계라는 균등 유한성(uniform finiteness)이다. 둘째는 셀 분해이고, 셋째는 정의 가능 함수가 셀마다 연속이 되게 나눌 수 있다는 조각별 연속성이다. $n=1$ 에서 셀 분해는 o-최소성의 정의이고, 조각별 연속성은 단조성 정리다. 닫힌 단위 원판은 두 점 $(\pm 1,0)$ 과 $C=(-1,1)$ 위의 아래 반원 $\Gamma(-f)$, 내부 $(-f,f)\_C$, 위 반원 $\Gamma(f)$ 의 다섯 셀로 나뉜다.

## 차원과 유한성

정의 가능 집합 $A$ 의 차원은 그 셀 분해에 나오는 셀의 차원 가운데 가장 큰 값이고, 분해를 어떻게 잡아도 같다. 빈 집합의 차원은 $-\infty$ 로 둔다. 정의 가능 집합 $A,B$ 와 정의 가능 함수 $f$ 에 대해 다음이 성립한다.[^1]

$$
\dim(A \cup B) = \max(\dim A, \dim B),
\qquad
\dim f(A) \le \dim A
$$

정의 가능 집합은 정의 가능하게 연결된(definably connected) 성분 유한 개로 나뉘고, 각 성분은 정의 가능하다. 정의 가능 집합 $A\subseteq M^m\times M^n$ 의 올 $A_t=\lbrace x:(t,x)\in A\rbrace$ 들의 성분 개수는 $t$ 에 무관한 상수로 유계다.[^3]

## o-최소인 구조

[실폐체](real-closed-fields.md)는 o-최소다. 한정사 소거(quantifier elimination)로 정의 가능 집합이 다항식의 부호 조건이 되고, 한 변수 다항식의 부호는 근 사이에서 일정하다. 실수체에 [지수함수](exponential-function.md)를 더한 $(\mathbb R, +, \cdot, \lt, \exp)$ 도 o-최소다. Wilkie 는 1996년에 이 구조의 이론이 모형 완전(model complete)함을 증명했다.[^4]

# 활용

- 실폐체의 한정사 소거는 실수 순서체 이론의 결정 절차(decision procedure)를 준다.
- 제한된 해석 함수(restricted analytic function)는 $\lbrack -1,1\rbrack^n$ 위에서 실해석적인 함수를 그 위에서는 그대로 두고 밖에서 $0$ 으로 바꾼 함수다. 실수체에 이런 함수를 모두 더한 구조 $\mathbb R\_{\mathrm{an}}$ 은 o-최소이고, 그 정의 가능 집합은 대역적 준해석적 집합(globally subanalytic set)과 같다.[^5] 그래서 대역적 준해석적 집합의 연결 성분이 유한 개라는 것이 셀 분해에서 나온다. 유계가 아닌 준해석적 집합은 $\mathbb Z\subset\mathbb R$ 처럼 성분이 무한히 많을 수 있다.
- [Pila–Wilkie 정리](pila-wilkie-theorem.md)는 o-최소 구조에서 정의 가능한 $X\subseteq\mathbb R^n$ 에서, 양의 차원인 연결 준대수 부분집합을 모두 합한 $X^{\mathrm{alg}}$ 을 뺀 나머지를 본다. 이 나머지 위에 놓인 높이 $T$ 이하의 유리점은 임의의 $\varepsilon\gt 0$ 에 대해 많아야 $c(X,\varepsilon)T^\varepsilon$ 개다.[^6] Pila 와 Zannier 는 이 정리와 꼬임점의 Galois 켤레 수에 대한 Masser 의 아래 한계를 묶어 [Manin–Mumford 추측](manin-mumford-conjecture.md)을 새로 증명했다.[^7] Pila 는 o-최소 구조의 이론으로 $\mathbb C^n$ 의 [André–Oort 추측](andre-oort-conjecture.md)을 증명했다.[^8]
- Pillay 정리(Pillay's theorem)는 o-최소 구조에서 정의 가능한 군에 정의 가능한 다양체 구조를 주어 위상군으로 만들 수 있다는 정리다. 구조의 순서가 $(\mathbb R,\lt)$ 이면 이 군은 국소 유클리드 위상군이 되고, Hilbert 다섯째 문제의 해결에 따라 [Lie 군](lie-groups.md)이다.[^9]

[^1]: Lou van den Dries, *Tame Topology and O-minimal Structures*, London Mathematical Society Lecture Note Series 248, Cambridge University Press (1998), ISBN 0-521-59838-9. 셀 분해 정리는 3장, 차원은 4장에 있다.

[^2]: J. Knight, A. Pillay, C. Steinhorn, DOI 10.2307/2000053.

[^3]: M. Coste, *An introduction to o-minimal geometry*, 2.2절 정리 2.9, 2.10, 2.12 와 3장, https://perso.univ-rennes1.fr/michel.coste/polyens/OMIN.pdf

[^4]: A. J. Wilkie, "Model completeness results for expansions of the ordered field of real numbers by restricted Pfaffian functions and the exponential function", Journal of the American Mathematical Society 9 (1996), 1051–1094, DOI 10.1090/S0894-0347-96-00216-0.

[^5]: J. Denef, L. van den Dries, "p-adic and real subanalytic sets", Annals of Mathematics 128 (1988), 79–138, DOI 10.2307/1971463.

[^6]: J. Pila, A. J. Wilkie, Duke Mathematical Journal 133 (2006), 591–616, DOI 10.1215/S0012-7094-06-13336-7.

[^7]: J. Pila, U. Zannier, Rendiconti Lincei 19 (2008), 149–162, DOI 10.4171/RLM/514, arXiv:0802.4016.

[^8]: J. Pila, Annals of Mathematics 173 (2011), 1779–1840, DOI 10.4007/annals.2011.173.3.11.

[^9]: A. Pillay, "On groups and fields definable in o-minimal structures", Journal of Pure and Applied Algebra 53 (1988), 239–255.

# 연관 문서

## 선수지식

- [모형론](model-theory.md)
- [실폐체](real-closed-fields.md)

## 더 알아보기

- [Pila–Wilkie 정리](pila-wilkie-theorem.md)

#logic #foundations #algebra #topology
