# Boolean 값 모형

# 개요

**Boolean 값 모형(Boolean-valued model)** 은 문장마다 참이나 거짓 대신 얼마나 참인지를 나타내는 값을 주는 모형이다. 동전을 아직 던지지 않았을 때 '앞면이 나온다' 는 참도 거짓도 아니고 앞면이 나오는 경우 전체라는 값을 갖고, '앞면이나 뒷면이 나온다' 는 모든 경우라는 값을 가져 참이 된다. Boolean 값 모형은 이런 값을 완비 [Boole 대수](boolean-algebras.md)(complete Boolean algebra)의 원소로 주고, 집합론의 문장이 모든 경우라는 값을 갖는지 따지는 방식으로 문장의 독립성을 증명한다.

# 직관

동전을 던지기 전에 문장 '앞면이 나온다' 에 그 문장이 참인 경우들의 집합 $\lbrace H\rbrace$ 를 값으로 준다. '뒷면이 나온다' 의 값은 $\lbrace T\rbrace$ 다. 두 문장의 '그리고' 는 두 값의 교집합 $\varnothing$ 을, '또는' 은 합집합 $\lbrace H,T\rbrace$ 를, '아니다' 는 여집합을 값으로 갖는다. 값이 경우 전체 $\lbrace H,T\rbrace$ 인 문장은 동전이 어떻게 나오든 참이다.

[강제법](forcing.md)에서 조건 $p$ 가 논리식 $\varphi$ 를 강제한다는 관계 $p \Vdash \varphi$ 를 다룰 때, $q\le p$ 는 $q$ 가 $p$ 보다 강하다는 뜻이다. $p$ 가 $\varphi$ 를 강제하면 $p$ 보다 강한 조건도 모두 $\varphi$ 를 강제하므로, $\varphi$ 를 강제하는 조건 전체는 아래로 닫혀 있다. 이 집합이 동전의 예에서 문장이 참인 경우들의 집합에 해당한다. 두 논리식의 논리곱을 강제하는 조건은 각각을 강제하는 조건들의 교집합이고, $\neg\varphi$ 를 강제하는 조건은 $\varphi$ 를 강제하는 어떤 조건과도 양립하지 않는 조건이다.

그런데 $\varphi\vee\psi$ 를 강제하는 조건 전체는 두 집합의 합집합보다 클 수 있다. $p$ 자신은 어느 쪽도 강제하지 않아도, $p$ 보다 강한 조건마다 다시 강하게 하면 $\varphi$ 나 $\psi$ 를 강제하게 될 수 있기 때문이다. 그래서 조건의 [부분순서](partial-orders.md)를 완비 Boole 대수로 채워 넣는다. 그러면 $\varphi$ 에 그 대수의 원소 하나를 대응시킬 수 있고, 강제 관계는 그 원소가 $p$ 이상인지를 묻는 것이 된다. 일반 필터를 고르는 단계 없이 이 값만으로 독립성을 증명할 수 있다.

# 정의

## 완비 Boole 대수

Boole 대수 $B$ 의 모든 부분집합 $S$ 가 상한 $\bigvee S$ 와 하한 $\bigwedge S$ 를 가지면 $B$ 를 **완비 Boole 대수(complete Boolean algebra)** 라 한다. $1$ 은 $B$ 의 최대원, $0$ 은 최소원이다. $\mathcal P(\lbrace H,T\rbrace)$ 는 상한이 합집합, 하한이 교집합인 완비 Boole 대수이고, $1=\lbrace H,T\rbrace$, $0=\varnothing$ 이다.

## Boolean 값 우주

**Boolean 값 우주(Boolean-valued universe)** $V^B$ 는 완비 Boole 대수 $B$ 에 대해 [서수](ordinals.md)에 대한 초한재귀(transfinite recursion)로 정의되는 모임(class)이다. $V^B_\alpha$ 의 원소는 정의역이 $\bigcup_{\beta \lt \alpha} V^B_\beta$ 의 부분집합이고 값이 $B$ 에 있는 함수다.

$$
V^B = \bigcup_{\alpha \in \mathrm{Ord}} V^B_\alpha
$$

원소 $u \in V^B$ 는 이름(name)이라 부른다. $u$ 는 정의역에 든 이름 $w$ 마다 $w$ 가 $u$ 에 속할 정도 $u(w)\in B$ 를 매긴 함수다.

직관 절의 동전으로 $B=\mathcal P(\lbrace H,T\rbrace)$ 를 잡는다. $V^B_0$ 의 원소는 정의역이 공집합인 함수 $\varnothing$ 하나이고, 공집합의 이름이다. $V^B_1$ 에는 $b\in B$ 마다 $u_b=\lbrace (\varnothing,b)\rbrace$ 가 있다. $u_{\lbrace H\rbrace}$ 는 앞면이 나오면 공집합을 원소로 갖고 뒷면이 나오면 원소가 없는 집합의 이름이다.

## 값매김

**값매김(valuation)** $\lVert\cdot\rVert$ 는 논리식마다 $B$ 의 원소를 주는 대응이다. 아래 식의 $\bigvee$ 와 $\bigwedge$ 는 $B$ 에서 부분집합의 상한과 하한이고, $a\Rightarrow b$ 는 $\neg a\vee b$ 다. 두 식은 서로를 부르므로 $u$ 와 $v$ 가 처음 나타나는 단계의 쌍에 대한 재귀로 함께 정한다.

$$
\lVert u\in v\rVert=\bigvee_{w\in\mathrm{dom}(v)}\bigl(v(w)\wedge\lVert u=w\rVert\bigr)
$$

$$
\lVert u=v\rVert=\bigwedge_{w\in\mathrm{dom}(u)}\bigl(u(w)\Rightarrow\lVert w\in v\rVert\bigr)\wedge\bigwedge_{w\in\mathrm{dom}(v)}\bigl(v(w)\Rightarrow\lVert w\in u\rVert\bigr)
$$

논리 기호는 대수의 연산으로 옮긴다.

$$
\lVert \varphi \wedge \psi\rVert = \lVert\varphi\rVert \wedge \lVert\psi\rVert, \qquad \lVert \neg\varphi\rVert = \neg\lVert\varphi\rVert
$$

한정사(quantifier)의 값은 $B$ 의 완비성으로 정한다. $V^B$ 는 집합이 아니지만 값 $\lVert\varphi(u)\rVert$ 는 모두 $B$ 의 원소이므로 상한과 하한이 있다.

$$
\lVert \exists x\thinspace \varphi(x)\rVert = \bigvee_{u \in V^B} \lVert \varphi(u)\rVert, \qquad \lVert \forall x\thinspace \varphi(x)\rVert = \bigwedge_{u \in V^B} \lVert \varphi(u)\rVert
$$

$\varnothing$ 의 정의역이 비어 있으므로 $\lVert\varnothing=\varnothing\rVert$ 는 빈 하한 둘의 만남이고, 빈 하한은 최대원 $1$ 이다. 그래서 위 예에서 다음이 나온다.

$$
\lVert\varnothing\in u_{\lbrace H\rbrace}\rVert=u_{\lbrace H\rbrace}(\varnothing)\wedge\lVert\varnothing=\varnothing\rVert=\lbrace H\rbrace\wedge 1=\lbrace H\rbrace
$$

그 부정의 값은 $\lbrace T\rbrace$ 다.

문장 $\sigma$ 가 $V^B$ 에서 **성립한다(holds)** 는 것은 $\lVert\sigma\rVert = 1$ 이라는 뜻이다. 위 예에서 $\varnothing\in u_{\lbrace H\rbrace}\vee\neg(\varnothing\in u_{\lbrace H\rbrace})$ 의 값은 $\lbrace H\rbrace\cup\lbrace T\rbrace=1$ 이므로 성립하고, $\varnothing\in u_{\lbrace H\rbrace}$ 자신은 성립하지도 그 부정이 성립하지도 않는다.

# 성질

## 공리의 보존

[ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)의 모든 공리가 $V^B$ 에서 값 $1$ 을 갖는다[^1].

어떤 집합이 있다고 주장하는 공리는 그 집합의 이름을 $V^B$ 안에서 지어 보인다. 분리 공리에서는 정의역이 $\mathrm{dom}(u)$ 이고 $w(x)=u(x)\wedge\lVert\varphi(x)\rVert$ 인 이름 $w$ 가 $\lbrace x\in u:\varphi(x)\rbrace$ 의 이름이다. [선택공리](axiom-of-choice.md)는 $V$ 의 정렬을 이름 쪽으로 옮긴다. 외연 공리와 정칙성 공리는 이름을 짓지 않고, 값을 계산하거나 이름의 단계에 대한 귀납으로 보인다. 양화사의 값이 무한 상한이 되므로 $B$ 의 완비성이 있어야 한다.

## 강제 순서와의 대응

강제 순서(forcing poset) $P$ 에 대해 $P$ 의 정칙 열린집합(regular open set)들이 이루는 완비 Boole 대수 $B$ 가 있고, 모든 논리식에 대해 $p \Vdash \varphi$ 인 것과 $p \le \lVert\varphi\rVert$ 인 것이 동치다.

$P$ 의 아래로 닫힌 부분집합을 열린집합으로 두면 $P$ 가 [위상 공간](topology.md)이 된다. 열린집합 $U$ 가 자기 폐포의 내부와 같으면 $U$ 를 정칙 열린집합이라 하고, 정칙 열린집합 전체 $\mathrm{RO}(P)$ 는 포함관계로 완비 Boole 대수를 이룬다. 조건 $p$ 를 $\lbrace q:q\le p\rbrace$ 의 폐포의 내부로 보내는 사상 $e$ 는 순서를 보존하고, 그 상은 $\mathrm{RO}(P)$ 의 $0$ 아닌 원소들 사이에서 조밀하다. $P$ 가 분리적(separative)이면, 곧 $q\not\le p$ 일 때마다 $p$ 와 양립하지 않는 $r\le q$ 가 있으면, $e$ 는 단사다. 위 동치에서 $p\le\lVert\varphi\rVert$ 는 $e(p)\le\lVert\varphi\rVert$ 로 읽는다.

$P$ 의 이름을 대응하는 $B$ 의 이름으로 옮긴 뒤, $p\Vdash\varphi$ 와 $e(p)\le\lVert\varphi\rVert$ 가 동치라는 것을 논리식의 구성에 대한 귀납으로 보인다. 원자식에서는 두 쪽의 재귀식이 같은 꼴이다. $\wedge$, $\neg$, $\exists$ 에서는 직관 절에서 본 강제 관계의 규칙이 $B$ 의 만남, 보수, 상한과 맞는다.

가산 추이 모형(countable transitive model) 쪽은 모형 $M\lbrack G\rbrack$ 을 실제로 만들지만, ZFC 에서 증명되지 않는 "ZFC 의 가산 추이 모형이 있다" 는 가정을 쓰거나 ZFC 의 유한 부분만 다루도록 논증을 고쳐야 한다. Boolean 값 쪽은 새 모형을 만들지 않고, 문장마다 $B$ 의 원소를 값으로 준 채로 계산한다.

## 독립성 증명

$B$ 를 Cohen 순서(Cohen forcing) $\mathrm{Add}(\omega,\aleph_2)$ 의 정칙 열린집합 대수 $\mathrm{RO}(\mathrm{Add}(\omega,\aleph_2))$ 로 잡으면, $V^B$ 에서 [연속체 가설](continuum-hypothesis.md)의 값이 $0$ 이다.

ZFC 에서 증명되는 문장은 값이 $1$ 이다. 공리와 논리 공리의 값이 $1$ 이고, $\lVert\sigma\rVert=1$ 이며 $\lVert\sigma\Rightarrow\tau\rVert=1$ 이면 $\lVert\tau\rVert=1$ 이기 때문이다. ZFC 가 연속체 가설을 증명한다면 그 값이 $1$ 이어야 하지만 값은 $0$ 이고 $B$ 에서 $0\ne 1$ 이므로, ZFC 는 연속체 가설을 증명하지 못한다. 이 논증에는 모형의 존재가 필요 없고 값 계산만 있으면 된다. 연속체 가설의 부정도 증명되지 않는다는 나머지 절반은, 연속체 가설의 값이 $1$ 이 되는 다른 대수로 같은 방식으로 보인다.

## 몫과 초곱

$B$ 의 초필터(ultrafilter) $U$ 로 $V^B$ 를 나누면 두 값 모형 $V^B/U$ 가 되고, 이 조작은 멱집합 대수 위의 초필터만 쓰던 [초곱](ultraproducts.md)을 임의의 완비 Boole 대수로 넓힌 것이다[^2]. 문장 $\sigma$ 가 $V^B/U$ 에서 참인 것은 $\lVert\sigma\rVert\in U$ 인 것과 같다[^2]. $U$ 가 $V$ 안에 있을 때, $V$ 의 원소 $x$ 의 표준 이름 $\check x$ 만 모은 부분 $\check V_U$ 로 가는 사상 $x\mapsto\lbrack\check x\rbrack_U$ 는 기본 매장(elementary embedding)이고, $V^B/U$ 전체는 $\check V_U$ 에 그 위의 일반 필터를 더한 강제 확대다[^2]. 그래서 $V$ 와 기본 동치(elementarily equivalent)인 것은 $V^B/U$ 전체가 아니라 $\check V_U$ 다.


# 활용

- 독립성 증명을 값 계산으로 바꾼다. 연속체 가설의 부정, [Suslin 문제](suslin-problem.md)의 Suslin 가설(Suslin's hypothesis), [Martin 의 공리](martins-axiom.md)가 ZFC 와 모순되지 않음을 가산 추이 모형 없이 보일 수 있다.
- [토포스](topos-theory.md)의 한 사례를 준다. 완비 Boole 대수 $B$ 위의 [층](sheaves.md)(sheaf)들이 이루는 토포스(topos)는 내부 논리가 고전 논리이고, Boolean 값 모형을 이 토포스로 다시 쓸 수 있다.
- 값을 Boole 대수가 아닌 완비 [Heyting 대수](heyting-algebras.md)로 바꾸면 [직관주의](intuitionism.md) 집합론의 모형이 나온다. 이때 값매김의 $a\Rightarrow b$ 는 $\neg a\vee b$ 가 아니라 Heyting 대수의 함의이고, 배중률 $\varphi\vee\neg\varphi$ 의 값이 $1$ 보다 작은 문장이 생길 수 있다.
- 확률과의 대응을 준다. $\lbrack 0,1\rbrack$ 의 Lebesgue 가측집합을 [측도](measure.md) $0$ 인 차이만큼 다른 것끼리 묶은 측도 대수(measure algebra)를 값으로 쓰면 [무작위 실수 강제법](random-real-forcing.md)과 같은 결과가 나온다. 이때 문장의 값은 측도 대수의 원소이므로, 그 측도를 문장이 성립할 확률로 읽을 수 있다.

[^1]: John L. Bell, *Set Theory: Boolean-Valued Models and Independence Proofs*, 3rd ed., Oxford Logic Guides 47, Oxford University Press (2005), ISBN 978-0-19-856852-0, Ch. 1.
[^2]: Joel David Hamkins, Daniel Evan Seabold, "Well-founded Boolean ultrapowers as large cardinal embeddings", arXiv:1206.6075.

# 연관 문서

## 선수지식

- [Boole 대수](boolean-algebras.md)
- [강제법](forcing.md)

## 더 알아보기

- [무작위 실수 강제법](random-real-forcing.md)

#set_theory #logic #order_theory
