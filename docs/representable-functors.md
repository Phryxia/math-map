# 표현 가능 함자

# 개요

**표현 가능 함자(representable functor)** 는 어떤 대상으로 들어오는 사상들의 집합과 자연동형인 함자다. 집합의 곱은 순서쌍의 집합인데, 군이나 위상공간에서 같은 곱을 만들려면 원소를 쓰지 않고 곱을 적어야 한다. 곱으로 가는 사상이 두 성분으로 가는 사상의 쌍과 일대일로 대응한다는 성질만 적으면, 곱은 그 대응을 주는 대상으로 정해진다.

# 직관

집합 $X$ 에서 곱 $A\times B$ 로 가는 함수는 $X\to A$ 와 $X\to B$ 두 함수의 쌍과 일대일 대응한다. $X$ 를 바꿔도 대응 규칙은 같아서 $g:X'\to X$ 로 앞에서 합성하면 양변이 함께 바뀐다. 이 대응을 식으로 쓰면 다음 동형이다.

$$
\mathrm{Hom}(X,A\times B)\thinspace\cong\thinspace\mathrm{Hom}(X,A)\times\mathrm{Hom}(X,B)
$$

오른쪽은 $X$ 마다 집합 $F(X)=\mathrm{Hom}(X,A)\times\mathrm{Hom}(X,B)$ 를 주는 [함자](functors.md)이므로 $A\times B$ 를 모르고도 쓸 수 있다. 곱을 만드는 일은 $\mathrm{Hom}(-,C)$ 가 이 $F$ 와 [자연동형](natural-transformations.md)이 되는 대상 $C$ 를 찾는 일로 바뀐다. 그런 $C$ 를 찾아 $X=C$ 로 두면 동형이 항등사상 $1_C$ 를 보내는 곳은 $F(C)$ 의 원소 하나, 곧 사상 쌍 $(p,q)$ 다. $f:X\to C$ 가 $(p\circ f,\thinspace q\circ f)$ 로 가므로 다른 $X$ 의 대응도 이 쌍으로 결정된다.

곱, 자유군, 텐서곱처럼 보편 성질로 정의하는 대상은 모두 어떤 함자를 표현하는 대상이다. [Yoneda lemma](yoneda-lemma.md)에 따라 표현하는 대상은 유일한 동형까지 하나로 정해진다.

# 정의

## 표현 가능 함자

$\mathcal C$ 를 국소적으로 작은(locally small) [범주](category.md)라 하자. 반변 함자 $F:\mathcal C^{\mathrm{op}}\to\mathbf{Set}$ 가 **표현 가능(representable)** 하다는 것은 대상 $A$ 와 다음 자연동형이 있다는 뜻이다.

$$
\eta:\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(-,A)\thinspace\xrightarrow{\cong}\thinspace F
$$

쌍 $(A,\eta)$ 를 $F$ 의 **표현(representation)** 이라 한다. 공변 함자 $\mathcal C\to\mathbf{Set}$ 에 대해서는 $\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(A,-)$ 를 쓴다.

직관 절의 $F(X)=\mathrm{Hom}(X,A)\times\mathrm{Hom}(X,B)$ 는 집합의 범주에서 $A\times B$ 가 표현한다. 집합 $X$ 에 부분집합 전체 $\mathcal P(X)$ 를, 함수에 역상을 대응시키는 반변 함자는 $\lbrace 0,1\rbrace$ 이 표현한다. 부분집합 $S\subseteq X$ 는 $S$ 에서 $1$, 밖에서 $0$ 인 함수 $X\to\lbrace 0,1\rbrace$ 와 대응한다.

## 보편원소

표현 $(A,\eta)$ 에 대해 다음 원소를 **보편원소(universal element)** 라 한다. $1_A$ 는 $A$ 의 항등사상이다.

$$
u=\eta_A(1_A)\in F(A)
$$

직관 절의 곱에서 보편원소는 사영의 쌍 $(p,q)$ 이고, 부분집합 함자에서는 $\lbrace 0,1\rbrace$ 의 부분집합 $\lbrace 1\rbrace$ 이다. $X\to\lbrace 0,1\rbrace$ 의 역상으로 $\lbrace 1\rbrace$ 을 당기면 그 함수가 대응하는 부분집합이 나온다.

# 성질

## 보편원소의 성질

$u$ 가 보편원소일 필요충분조건은, 모든 대상 $X$ 와 모든 $x\in F(X)$ 에 대해 $F(f)(u)=x$ 인 사상 $f:X\to A$ 가 유일하게 있다는 것이다.

## 보편원소와 표현의 대응

Yoneda lemma 는 다음 전단사로 자연변환 전체를 원소 하나로 바꾼다. 전단사는 $\eta$ 를 $\eta_A(1_A)$ 로 보낸다.

$$
\mathrm{Nat}(\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(-,A),F)\thinspace\cong\thinspace F(A)
$$

이 대응에서 자연동형에 해당하는 쪽이 보편원소다. 표현을 찾는 일과 보편원소를 찾는 일이 같다.

## 표현의 유일성

$(A,\eta)$ 와 $(B,\theta)$ 가 같은 $F$ 의 표현이면 $\theta^{-1}\circ\eta$ 가 $\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(-,A)$ 와 $\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(-,B)$ 사이의 자연동형이다. Yoneda 매장(Yoneda embedding)이 충실충만(fully faithful)하므로 이 자연동형은 동형 $A\cong B$ 에서 오고, 그 동형은 보편원소를 보편원소로 보내는 유일한 사상이다.

## 극한 보존과 표현 불가능성

$\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(-,A)$ 는 쌍대극한을 극한으로 바꾸고 $\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(A,-)$ 는 극한을 극한으로 보낸다. 그러므로 이 보존을 어기는 함자는 표현 가능하지 않다.

공변 멱집합 함자 $\mathcal P:\mathbf{Set}\to\mathbf{Set}$ 가 그런 예다. $\mathcal P$ 를 $A$ 가 표현한다면 $\mathrm{Hom}(A,\varnothing)\cong\mathcal P(\varnothing)$ 인데 오른쪽은 원소가 하나이므로 $A=\varnothing$ 이다. 그런데 $\mathrm{Hom}(\varnothing,X)$ 는 모든 $X$ 에서 원소가 하나이고 $\mathcal P(X)$ 는 $2^{\lvert X\rvert}$ 개이므로 모순이다.

## 수반의 판정

함자 $G:\mathcal D\to\mathcal C$ 가 왼쪽 [수반](adjunctions.md)을 가질 필요충분조건은, $\mathcal C$ 의 각 대상 $C$ 마다 공변 함자 $\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(C,G-)$ 가 표현 가능하다는 것이다. 표현하는 대상을 $F(C)$ 라 놓으면 $F$ 가 함자가 되고 다음 동형이 자연동형이 된다[^1].

$$
\mathop{\mathrm{Hom}}\nolimits_{\mathcal D}(F(C),D)\thinspace\cong\thinspace \mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(C,GD)
$$

# 활용

- 자유 대상. 망각 함자 $U:\mathbf{Grp}\to\mathbf{Set}$ 에 대해 $\mathop{\mathrm{Hom}}\nolimits_{\mathbf{Set}}(S,U-)$ 를 표현하는 군이 $S$ 위의 자유군이고, 보편원소는 생성원을 넣는 함수 $S\to UF(S)$ 다.
- 텐서곱. [가군](modules.md) $A,B$ 를 고정하고 $C$ 에 쌍선형 사상의 집합을 주는 함자를 표현하는 대상이 [텐서곱](tensor-products.md) $A\otimes B$ 이고, 보편원소는 $(a,b)\mapsto a\otimes b$ 다.
- [극한과 쌍대극한](limits-colimits.md)의 정의도 표현이다. 원뿔(cone) 전체를 주는 함자를 표현하는 대상이 극한이다.
- $H^n(X;G)\cong\lbrack X,K(G,n)\rbrack$ 는 [코호몰로지](cohomology.md) 함자를 [Eilenberg–MacLane 공간](eilenberg-maclane-spaces.md)이 표현한다는 뜻이다. 이런 표현의 존재 조건을 [Brown 표현 정리](brown-representability.md)가 준다.
- [모듈라이 공간](moduli-space.md)의 섬세 모듈라이 공간(fine moduli space)은 모듈라이 함자를 표현하는 스킴이다. 자기동형 때문에 표현이 없으면 집합 대신 groupoid 에 값을 두는 [대수적 스택](algebraic-stacks.md)을 쓴다.

[^1]: Emily Riehl, *Category Theory in Context*, §2.4 와 §4.2. 표현 가능성, 보편원소, 수반의 판정. https://emilyriehl.github.io/files/context.pdf

# 연관 문서

## 선수지식

- [Yoneda lemma](yoneda-lemma.md)

## 더 알아보기

- [Grothendieck 구성](grothendieck-construction.md)
- [Brown 표현 정리](brown-representability.md)
- [Grothendieck 위상](grothendieck-topologies.md)
- [대수적 스택](algebraic-stacks.md)

#category_theory #algebra #algebraic_topology
