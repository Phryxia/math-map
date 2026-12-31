# Grothendieck 구성

# 개요

**Grothendieck 구성(Grothendieck construction)** 은 [범주](category.md) $\mathcal C$ 에서 집합이나 범주로 가는 [함자](functors.md) $F$ 가 주는 대상들을 한 범주에 모아, 그 범주에서 $\mathcal C$ 로 가는 사영 함자 하나로 바꾸는 구성이다. 집합 $I$ 의 원소 $i$ 마다 집합 $X_i$ 가 있으면 이것들을 쌍 $(i,x)$ 의 집합, 곧 서로소 합집합 하나와 $I$ 로 가는 사영으로 바꿀 수 있다. 함자는 대상마다 집합을 줄 뿐 아니라 사상마다 함수를 주므로, 쌍들 사이에도 사상이 생긴다. Grothendieck 구성은 그 사상까지 담아 함자를 범주 하나와 사영 함자로 바꾸고, 함자에 대한 물음을 그 범주에 대한 물음으로 옮긴다. 집합으로 가는 함자에 대한 구성을 **원소의 범주(category of elements)** 라 한다.[^1]

# 직관

대상이 $a$, $b$ 둘이고 항등이 아닌 사상이 $u\colon a\to b$ 하나뿐인 범주를 $\mathcal C$ 라 하자. 함자 $F\colon\mathcal C\to\mathbf{Set}$ 를 $F(a)=\lbrace 1,2\rbrace$, $F(b)=\lbrace p,q\rbrace$, $F(u)(1)=F(u)(2)=p$ 로 둔다.

$F$ 를 "대상마다 집합" 으로만 보면 $\lbrace 1,2\rbrace$ 와 $\lbrace p,q\rbrace$ 가 따로 놓여 있다. 이 원소들을 한자리에 모아 각 원소에 어느 대상에서 왔는지를 붙이면 $(a,1)$, $(a,2)$, $(b,p)$, $(b,q)$ 네 쌍이 된다. $F(u)$ 가 $1$ 과 $2$ 를 $p$ 로 보내므로 $u$ 를 화살표 $(a,1)\to(b,p)$ 와 $(a,2)\to(b,p)$ 로 그린다. $(b,q)$ 로 들어오는 화살표는 없다.

이렇게 얻은 범주에는 쌍 $(c,x)$ 를 $c$ 로 보내는 사영이 있고, $a$ 위에는 $F(a)$ 의 원소가, $b$ 위에는 $F(b)$ 의 원소가 놓인다. 함자 $F$ 가 가진 정보는 이 범주와 사영에 모두 남는다. $F(u)(x)$ 는 $(a,x)$ 에서 $u$ 위로 나가는 유일한 화살표의 끝으로 읽힌다.

# 정의

## 원소의 범주

$F\colon\mathcal C\to\mathbf{Set}$ 를 함자라 하자. **원소의 범주** $\int_{\mathcal C}F$ 는 다음 범주다.[^1]

- 대상은 $\mathcal C$ 의 대상 $c$ 와 원소 $x\in F(c)$ 의 쌍 $(c,x)$ 다.
- $(c,x)$ 에서 $(c',x')$ 로 가는 사상은 $F(u)(x)=x'$ 인 $\mathcal C$ 의 사상 $u\colon c\to c'$ 이다.
- 합성과 항등은 $\mathcal C$ 의 것이다. $F(v)(F(u)(x))=F(v\circ u)(x)$ 이므로 합성이 다시 사상이 된다.

$\mathrm{el}(F)$ 로도 쓴다. $(c,x)$ 를 $c$ 로, 사상 $u$ 를 $u$ 로 보내는 함자 $\pi\colon\int_{\mathcal C}F\to\mathcal C$ 를 사영(projection)이라 한다.[^2] 직관 절의 범주가 이 정의의 예다. 집합 $I$ 를 항등 사상만 있는 범주로 보면 $F$ 는 집합의 족 $(X_i)\_{i\in I}$ 이고, $\int_I F$ 는 서로소 합집합 $\lbrace (i,x):x\in X_i\rbrace$ 를 항등 사상만 있는 범주로 본 것이다.[^2]

## 범주로 가는 함자

작은 범주들과 함자들의 범주를 $\mathbf{Cat}$ 라 하자. $F\colon\mathcal C\to\mathbf{Cat}$ 의 Grothendieck 구성 $\int_{\mathcal C}F$ 는 다음 범주다.[^3]

- 대상은 $\mathcal C$ 의 대상 $c$ 와 범주 $F(c)$ 의 대상 $a$ 의 쌍 $(c,a)$ 다.
- $(c,a)$ 에서 $(c',a')$ 로 가는 사상은 쌍 $(f,\varphi)$ 다. $f\colon c\to c'$ 은 $\mathcal C$ 의 사상이고, $\varphi\colon F(f)(a)\to a'$ 은 범주 $F(c')$ 의 사상이다.
- $(f,\varphi)$ 다음에 $(g,\psi)\colon(c',a')\to(c'',a'')$ 를 합성한 것은 $(g\circ f,\thinspace\psi\circ F(g)(\varphi))$ 다. $F(g)(\varphi)$ 는 $F(g)(F(f)(a))=F(g\circ f)(a)$ 에서 $F(g)(a')$ 로 가므로, 그 뒤에 $\psi$ 를 이을 수 있다.

$F(c)$ 가 모두 항등 사상만 있는 범주, 곧 집합이면 $\varphi$ 는 등식 $F(f)(a)=a'$ 과 같고, 이 정의는 원소의 범주가 된다. 사영 $(c,a)\mapsto c$ 도 같게 정한다.

$\mathcal C^{\mathrm{op}}$ 에서 $\mathbf{Cat}$ 로 가는 함자, 곧 반변 함자에 대해서도 같은 구성을 쓴다. 이때 사상 $(c,a)\to(c',a')$ 은 $f\colon c\to c'$ 과 $\varphi\colon a\to F(f)(a')$ 의 쌍이다. 문헌에서는 이 반변 판을 더 흔히 쓴다.[^3]

# 성질

## 표현 가능성과 시작 대상

$F\colon\mathcal C\to\mathbf{Set}$ 가 [표현 가능 함자](representable-functors.md)인 것과 $\int_{\mathcal C}F$ 가 시작 대상(initial object)을 갖는 것은 동치다.[^2]

$(c,x)$ 가 시작 대상이라는 것은 모든 대상 $(c',x')$ 에 대해 $F(u)(x)=x'$ 인 $u\colon c\to c'$ 이 정확히 하나 있다는 뜻이다. 이것은 $u\mapsto F(u)(x)$ 가 $\mathrm{Hom}(c,c')$ 에서 $F(c')$ 로 가는 전단사라는 말과 같다. 이 전단사들은 $c'$ 에 대해 자연스러우므로 $F\cong\mathrm{Hom}(c,-)$ 이다. 거꾸로 $F\cong\mathrm{Hom}(c,-)$ 이면 [Yoneda lemma](yoneda-lemma.md)에서 이 동형에 대응하는 원소 $x\in F(c)$ 를 잡아 $(c,x)$ 가 시작 대상이 된다.

직관 절의 $F$ 에서는 $(a,1)$ 이 시작 대상이 아니다. $(a,1)$ 에서 $(a,2)$ 로 가는 사상이 없기 때문이다. 실제로 이 $F$ 는 표현 가능하지 않다. $\mathrm{Hom}(a,-)$ 은 $a$ 에 원소 하나, $b$ 에 원소 하나를 주고, $\mathrm{Hom}(b,-)$ 은 $a$ 에 원소를 주지 않는다.

## 이산 쌍대올화

사영 $\pi\colon\int_{\mathcal C}F\to\mathcal C$ 는 다음 성질을 갖는다. 대상 $(c,x)$ 와 사상 $u\colon c\to c'$ 마다, $(c,x)$ 에서 나가며 $\pi$ 로 $u$ 가 되는 사상이 정확히 하나 있다. 그 끝은 $(c',F(u)(x))$ 다. 이 성질을 가진 함자를 이산 쌍대올화(discrete opfibration)라 한다. 원소의 범주는 집합으로 가는 함자와 이산 쌍대올화 사이의 동치를 준다.[^2] 반변 함자 쪽에서는 이산 올화(discrete fibration)가 나온다.

$\mathbf{Cat}$ 로 가는 반변 함자에서는, 더 일반적으로 의사함자(pseudofunctor) $\mathcal C^{\mathrm{op}}\to\mathbf{Cat}$ 와 $\mathcal C$ 위의 Grothendieck 올화(Grothendieck fibration) 사이의 2-범주 동치가 나온다.[^3]

## 전층은 표현 가능 전층의 쌍대극한이다

$\mathcal C$ 가 작은 범주이고 $P\colon\mathcal C^{\mathrm{op}}\to\mathbf{Set}$ 가 전층(presheaf)이라 하자. $P$ 의 원소의 범주 $I$, 사영 $p\colon I\to\mathcal C$, Yoneda 매장 $h\colon\mathcal C\to\widehat{\mathcal C}$ 를 이은 도식 $h\circ p$ 의 [쌍대극한](limits-colimits.md)이 $P$ 다. 여기서 $\widehat{\mathcal C}$ 는 전층의 범주다. 이것을 밀도 정리(density theorem)라 한다.[^4]

또 $P$ 위의 전층 범주를 잘라 낸 것은 원소의 범주 위의 전층 범주와 같다. 곧 $\widehat{\mathcal C}/P\simeq\widehat{\int_{\mathcal C}P}$ 다.[^2]

# 활용

- 반직접곱. 군 $G$ 를 대상이 하나이고 모든 사상이 가역인 범주로 보고, 그 대상을 군 $H$ 를 나타내는 범주로 보내는 함자를 잡는다. 이 함자를 주는 것은 군 준동형 $G\to\mathrm{Aut}(H)$ 를 주는 것과 같고, Grothendieck 구성은 대상이 하나인 범주, 곧 [반직접곱](semidirect-products.md)과 동형인 군을 준다.[^5]
- 뒤틀린 화살표 범주. hom 함자 $\mathrm{Hom}\colon\mathcal C^{\mathrm{op}}\times\mathcal C\to\mathbf{Set}$ 의 원소의 범주를 뒤틀린 화살표 범주(twisted arrow category)라 한다.[^5]
- 호모토피 쌍대극한. 작은 범주들로 된 도식의 Grothendieck 구성의 신경(nerve)은 Thomason 의 호모토피 쌍대극한 정리(homotopy colimit theorem)에 따라 그 도식의 호모토피 쌍대극한과 같다.[^5] 단체 집합(simplicial set)의 원소의 범주도 단체 호모토피 이론에서 쓰인다.
- 기원. Grothendieck 는 대수기하의 세미나 SGA 1 의 VI.8 절에서 이 구성을 도입했다.[^3]

[^1]: Category of elements, Wikipedia. https://en.wikipedia.org/wiki/Category_of_elements
[^2]: nLab, category of elements. https://ncatlab.org/nlab/show/category+of+elements
[^3]: nLab, Grothendieck construction. https://ncatlab.org/nlab/show/Grothendieck+construction
[^4]: Density theorem (category theory), Wikipedia. https://en.wikipedia.org/wiki/Density_theorem_(category_theory)
[^5]: Grothendieck construction, Wikipedia. https://en.wikipedia.org/wiki/Grothendieck_construction

# 연관 문서

## 선수지식

- [표현 가능 함자](representable-functors.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #algebra #algebraic_topology
