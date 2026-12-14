# Fontaine–Mazur 추측

# 개요

**Fontaine–Mazur 추측(Fontaine–Mazur conjecture)** 은 유리수체의 Galois 군의 $p$ 진 표현이 [대수다양체](algebraic-varieties.md)에서 오는지를 소수 $p$ 한 자리에서 확인하는 조건으로 판정할 수 있다는 1995 년의 추측이다.[^1] 순환지표를 $p$ 진 정수 $s$ 로 거듭제곱하면 $s$ 마다 표현이 하나씩 나와 셀 수 없이 많은 표현이 생긴다. 반면 다항식으로 정의된 다양체의 코호몰로지에서 나오는 표현은 셀 수 있게 많다. 어느 표현이 다양체에서 오는지 가르려면 다양체를 찾지 않고 판정하는 조건이 있어야 한다. 추측은 그 조건으로 [p 진 Hodge 이론](p-adic-hodge-theory.md)의 de Rham 조건과 유한 개 소수 밖의 비분기 조건을 내놓는다.

# 직관

$\mathbb Q$ 위의 매끄러운 사영 다양체는 유한한 자료로 주어지므로 동형을 무시하면 셀 수 있게 많고, 각각의 코호몰로지도 유한 차원이다. 기하에서 오는 표현은 전부 모아도 셀 수 있다. 연속 표현은 그렇지 않다.

$p$ 를 홀수 소수라 하자. 순환지표(cyclotomic character) $\chi\colon G_{\mathbb Q}\to\mathbb Z_p^\times$ 는 $g$ 가 $1$ 의 $p^n$ 제곱근 $\zeta$ 를 $\zeta^{\chi(g)}$ 로 보내도록 정한 지표다. $\mathbb Z_p^\times$ 의 원소는 $1$ 의 $(p-1)$ 제곱근 부분과 $1+p\mathbb Z_p$ 의 원소의 곱으로 유일하게 갈라지므로, $\chi$ 도 유한위수 지표 $\omega$ 와 $1+p\mathbb Z_p$ 값 지표 $\langle\chi\rangle$ 의 곱으로 갈라진다. $1+p\mathbb Z_p$ 에서는 $p$ 진 로그와 지수가 서로 역이어서 $p$ 진 정수 $s$ 로 거듭제곱할 수 있다.

$$
\begin{aligned}
\langle\chi\rangle^s(g)&=\langle\chi(g)\rangle^s\cr
&=\exp\bigl(s\log\langle\chi(g)\rangle\bigr)\qquad(s\in\mathbb Z_p)
\end{aligned}
$$

$s$ 가 $\mathbb Z_p$ 를 훑는 동안 이것은 서로 다른 지표를 주고, 이들은 모두 $p$ 밖에서 비분기다. 분기하는 소수가 유한 개라는 조건은 연속체 크기의 이 족에서 하나도 걸러내지 못한다.

$\langle\chi\rangle^s$ 가 $p$ 자리에서 de Rham 인 것은 $s\in\mathbb Z$ 일 때뿐이고, 그때 $\langle\chi\rangle^s=\chi^s\omega^{-s}$ 는 기하에서 온다. 예를 들어 $p=5$ 이면 $3$ 이 $\mathbb Z_5^\times$ 의 원소라 $s=1/3$ 도 $5$ 진 정수이고, $5$ 진 전개가 끝나지 않는다.

$$
\frac13=2+3\cdot5+1\cdot5^2+3\cdot5^3+\cdots
$$

$\langle\chi\rangle^{1/3}$ 은 [Sen 작용소](sen-theory.md)의 [고윳값](eigenvalues.md)이 $1/3$ 이라 정수가 아니므로 어떤 다양체의 코호몰로지에도 들어 있지 않다. 소수 $p$ 한 자리의 조건이 연속체에서 $\mathbb Z$ 만 남긴다.

# 정의

## 기하적 표현

$G_{\mathbb Q}=\mathrm{Gal}(\bar{\mathbb Q}/\mathbb Q)$ 의 연속 [Galois 표현](galois-representations.md) $\rho\colon G_{\mathbb Q}\to\mathrm{GL_n}(\mathbb Q_p)$ 를 생각하자. 매끄러운 사영 다양체 $X/\mathbb Q$ 와 정수 $i,j$ 가 있어 $\rho$ 가 다음 공간의 부분몫과 동형이면 $\rho$ 를 **기하적(geometric)** 이라 한다.

$$
H^i_{\mathrm{et}}\bigl(X_{\bar{\mathbb Q}},\mathbb Q_p\bigr)(j)
$$

$H^i_{\mathrm{et}}$ 는 [에탈 코호몰로지](etale-cohomology.md)이고 $(j)$ 는 작용에 $\chi^j$ 를 곱하는 $j$ 번째 Tate 꼬임(Tate twist)이다. 사영직선의 코호몰로지가 다음과 같으므로, 꼬임을 붙이면 모든 정수 $m$ 에서 $\chi^m$ 이 기하적이다.

$$
H^2_{\mathrm{et}}(\mathbb P^1_{\bar{\mathbb Q}},\mathbb Q_p)\cong\mathbb Q_p(-1)
$$

[타원곡선](elliptic-curves.md) $E$ 의 $H^1_{\mathrm{et}}$ 는 2 차원 기하적 표현이다.

## 거의 모든 곳 비분기

소수 $\ell$ 의 [관성군](ramification-groups.md)을 $I_\ell\subset G_{\mathbb Q}$ 라 할 때 $\rho(I_\ell)=1$ 이면 $\rho$ 가 $\ell$ 에서 **비분기(unramified)** 라 한다. 유한집합 $S$ 밖의 모든 $\ell$ 에서 비분기이면 거의 모든 곳 비분기라 한다. 이것은 $\rho$ 가 $S$ 밖에서 비분기인 $\mathbb Q$ 의 최대 확대의 Galois 군 $G_{\mathbb Q,S}$ 를 통해 인수분해되는 것과 같다. $1$ 의 $p$ 거듭제곱 제곱근을 모두 붙인 체가 $p$ 밖에서 비분기이므로 $\chi$ 는 $S=\lbrace p\rbrace$ 로 이 조건을 만족한다.

## p 에서 de Rham

국소 Galois 군 $G_{\mathbb Q_p}$ 로 제한한 $\rho$ 가 다음을 만족하면 $\rho$ 가 $p$ 에서 **de Rham** 이라 한다. 여기서 $B_{\mathrm{dR}}$ 은 p 진 Hodge 이론의 주기환(period ring)이다.

$$
\dim_{\mathbb Q_p}\bigl(B_{\mathrm{dR}}\otimes\rho\bigr)^{G_{\mathbb Q_p}}=n
$$

정수 $m$ 에 대해 $\chi^m$ 은 de Rham 이고, 직관 절의 $\langle\chi\rangle^{1/3}$ 은 de Rham 이 아니다.

## 추측

$\rho\colon G_{\mathbb Q}\to\mathrm{GL_n}(\mathbb Q_p)$ 가 기약이고 거의 모든 곳 비분기이며 $p$ 에서 de Rham 이면 $\rho$ 는 기하적이다[^1]. 이것이 Fontaine–Mazur 추측이다. 순환지표의 족에서 이 진술은 $\langle\chi\rangle^s$ 가 기하적인 것이 $s\in\mathbb Z$ 인 것과 동치라는 직관 절의 관찰이다.

$n=2$ 에서는 Hodge–Tate 무게(Hodge–Tate weight)와 홀짝성까지 지정한 형태로 적는다. $\rho\colon G_{\mathbb Q}\to\mathrm{GL_2}(\mathbb Q_p)$ 가 기약, 거의 모든 곳 비분기, $p$ 에서 de Rham 이고 Hodge–Tate 무게가 $k\ge2$ 인 $\lbrace 0,k-1\rbrace$ 로 서로 다르다고 하자. 복소켤레 $c$ 에서 $\det\rho(c)=-1$ 이면 $\rho$ 는 무게 $k$ 의 어떤 첨점 고유형식 $f$ 의 표현 $\rho_f$ 와 동형이라고 추측된다. $\rho_f$ 는 [모듈러 곡선](modular-curves.md)의 에탈 코호몰로지에서 Eichler–Shimura 구성으로 얻는 표현이므로, 이 형태에서 기하적이라는 결론은 모듈러라는 결론이 된다.

무게가 같은 $\lbrace 0,0\rbrace$ 인 경우 추측은 $\rho$ 의 상이 유한하다고 주장한다. 그러면 $\rho$ 가 Artin 표현(Artin representation)이 되고 Artin 추측(Artin conjecture)의 영역으로 넘어간다. 이 경우는 증명되지 않았다[^1].

## 보편 변형환과 Hecke 대수

Mazur 의 변형이론이 추측을 환 사이의 진술로 바꾼다. 잔여표현 $\bar\rho\colon G_{\mathbb Q,S}\to\mathrm{GL_2}(\mathbb F_p)$ 를 고정하면, $\bar\rho$ 를 $p$ 진 표현으로 올린 것들을 모두 분류하는 보편 변형환 $R_{\bar\rho}$ 가 있다. 한편 같은 잔여표현을 주는 고유형식들의 Hecke 작용소가 Hecke 대수 $\mathbb T_{\bar\rho}$ 를 이룬다. 고유형식마다 Galois 표현이 붙어 있으므로 그 표현들이 다음 자연사상을 정한다.

$$
R_{\bar\rho}\longrightarrow\mathbb T_{\bar\rho}
$$

이 사상이 동형이라는 것이 $R=\mathbb T$ 정리다. Fontaine–Mazur 추측을 이 언어로 옮기면, $p$ 에서 de Rham 조건을 만족하는 $R_{\bar\rho}$ 의 $\overline{\mathbb Q_p}$ 값 점이 모두 $\mathbb T_{\bar\rho}$ 를 거친다는 진술이 된다.

# 성질

## 역방향

기하적 표현은 거의 모든 곳 비분기이고 $p$ 에서 de Rham 이다. $X$ 가 좋은 환원을 갖는 소수 $\ell\ne p$ 에서는 매끄러운 고유 기저변환 정리(smooth proper base change theorem)가 비분기를 주고, $p$ 자리에서는 Faltings 와 Tsuji 의 비교동형(comparison isomorphism)이 de Rham 성을 준다. 추측의 내용은 그 역이다.

## 잠재적 반안정

Berger 의 $p$ 진 모노드로미 정리($p$-adic monodromy theorem)에 따라 de Rham 인 것은 **잠재적 반안정(potentially semistable)** 인 것, 곧 유한 확대 $L/\mathbb Q_p$ 위에서 반안정이 되는 것과 동치다. 잠재적 반안정 표현에는 Weil–Deligne 표현(Weil–Deligne representation)이 붙고, 이것이 $p$ 자리의 국소 Langlands 매개변수다.

## 알려진 경우

| 상황 | 결과 |
|---|---|
| $n=1$ | 정리. 유체론과 Kronecker–Weber |
| $n=2$ 이고 홀수, 서로 다른 Hodge–Tate 무게, $\bar\rho$ 를 $\mathbb Q(\zeta_p)$ 의 Galois 군으로 제한해도 기약 | Kisin, Emerton 이 증명[^2] |
| $n=2$ 이고 Hodge–Tate 무게 같음 | 증명되지 않음[^1]. Artin 추측과 얽힘 |
| $n=2$ 이고 짝수 | 추측의 결론은 그런 표현이 없다는 것이다 |
| $n\ge3$ | 증명되지 않음[^1] |

$n=2$ 증명은 두 단계다. [Serre 추측](serre-conjecture.md)(Khare–Wintenberger 정리)이 잔여표현 $\bar\rho$ 의 모듈러성을 주고, 모듈러성 올림 정리가 잔여적으로 모듈러이면서 $p$ 에서 de Rham 인 표현을 모듈러로 올린다. Kisin 은 올림 단계에서 $p$ 진 국소 Langlands 대응을 써서 국소 조건의 제약을 걷어냈다.

## 1 차원의 경우

$n=1$ 인 Fontaine–Mazur 는 [유체론](class-field-theory.md)의 따름정리다. Kronecker–Weber 정리로 $G_{\mathbb Q}$ 의 최대 아벨 몫은 다음과 같다.

$$
\begin{aligned}
G_{\mathbb Q}^{\mathrm{ab}}&\cong\widehat{\mathbb Z}^\times\cr
&\cong\prod_\ell\mathbb Z_\ell^\times
\end{aligned}
$$

거의 모든 곳 비분기인 연속 지표 $\eta\colon G_{\mathbb Q}\to\mathbb Q_p^\times$ 는 $\mathbb Z_p^\times$ 성분과 유한 성분으로 갈린다. $p$ 자리의 de Rham 조건이 $\mathbb Z_p^\times$ 성분을 정수 $m$ 에 대한 $\chi^m$ 으로 고정하므로, 유한위수 Dirichlet 지표 $\varepsilon$ 에 대해 다음 꼴만 남는다.

$$
\eta=\varepsilon\cdot\chi^{m}
$$

이런 $\eta$ 는 분원체 $\mathbb Q(\zeta_N)$ 의 코호몰로지에 들어 있다. 조건을 만족하는 것과 기하에서 오는 것이 일치한다.

## 두 조건의 독립성

한쪽 조건만으로는 결론이 성립하지 않는다. $s\notin\mathbb Z$ 인 $\langle\chi\rangle^s$ 는 $p$ 밖에서 분기하지 않지만 기하적이 아니다. 거꾸로 de Rham 조건만 걸면 무한히 많은 소수에서 분기하는 표현이 통과하고, 그런 표현은 도체가 정의되지 않아 자기동형 형식과 짝지을 대상이 없다. 조건 1 은 분기하는 소수를 유한 개로 묶고, 조건 2 는 $p$ 자리의 여과와 Frobenius 자료를 정수 무게로 묶는다.

## 고전점과 족

$p$ 진 자기동형 형식의 족([Hida 족](hida-theory.md), [고유다양체](eigenvariety.md))에서 난점이 드러난다. 족의 점들은 모두 거의 모든 곳 비분기인 Galois 표현을 주지만, de Rham 인 점은 정수 무게를 갖는 고전점뿐이고 그 집합은 족 안에서 조밀하되 여집합이 훨씬 크다. 나머지 점의 무게는 $p$ 진 무게 공간의 값이다.

추측은 de Rham 인 점이 모두 고전점이라고 주장한다. de Rham 성은 $p$ 자리의 국소 조건이고 고전성은 전역적인 자기동형 자료라, 국소 조건 하나가 족 안의 위치를 결정한다는 진술이다. Kisin 과 Emerton 은 $\mathrm{GL_2}(\mathbb Q_p)$ 의 $p$ 진 국소 Langlands 대응으로 그 국소 조건을 표현론적 조건으로 번역했다.

## Sen 무게의 정수성

Hodge–Tate 는 de Rham 보다 약한 조건이다. Sen 작용소의 고윳값이 정수이고 대각화되면 Hodge–Tate 지만, de Rham 이 되려면 여과가 $B_{\mathrm{dR}}$ 수준에서 정합해야 한다. 실제로 Hodge–Tate 이지만 de Rham 이 아닌 2 차원 표현이 있다. $\mathbb Q_p$ 를 부분표현으로, $\mathbb Q_p(1)$ 을 몫으로 갖는 확대를 보자.

$$
0\to\mathbb Q_p\to V\to\mathbb Q_p(1)\to0
$$

이런 확대는 $H^1(G_{\mathbb Q_p},\mathbb Q_p(-1))$ 의 원소로 분류되고 이 공간은 1 차원이다. $\mathbb C_p$ 로 계수를 올리면 확대가 갈라지므로 분할되지 않은 확대도 모두 Hodge–Tate 이고 무게는 정수다. 그러나 de Rham 인 확대는 분할된 것뿐이라, 분할되지 않은 $V$ 는 기하적이 아니다. Sen 무게의 정수성은 필요조건이고 후보를 걸러내는 데만 쓴다.

## 국소–전역 원리

이 추측은 국소–전역 원리의 한 형태다. [Hasse 원리](hasse-principle.md)류의 진술은 모든 자리의 정보를 모아 전역 결론을 얻지만, Fontaine–Mazur 는 한 자리 $p$ 의 정보와 나머지 자리의 비분기 조건만으로 전역 결론을 얻는다. $p$ 진 표현이 $\ell$ 진 표현과 달리 $p$ 자리에서 기하의 정보를 지고 있어 이 비대칭이 생긴다.

# 활용

## 모듈러성 정리의 최종 형태

Wiles 의 반안정 타원곡선 모듈러성, Breuil–Conrad–Diamond–Taylor 의 일반화, Khare–Wintenberger 의 Serre 추측은 잔여표현이 모듈러면 올려서 모듈러라는 구조를 공유한다. Fontaine–Mazur 는 잔여표현에 대한 가정 없이 국소 조건만으로 모듈러성을 주장한다. $n=2$ 경우의 결론은 다음과 같다.

> $\mathbb Q$ 위의 2 차원 홀수 기약 $p$ 진 Galois 표현으로 거의 모든 곳 비분기이고 $p$ 에서 de Rham 이며 서로 다른 정수 무게를 가진 것은 첨점 고유형식에서 온다.

[타원곡선](elliptic-curves.md)의 $p$ 진 Tate 가군이 정확히 이 유형이므로 모듈러성 정리가 특수 경우로 되살아난다.

## 계산에서의 필터

주어진 표현이 기하적인지 판정하는 절차는 필요조건을 차례로 검사하는 것이다.

1. 도체가 유한한가. 분기하는 소수를 나열할 수 있는가.
2. Sen 작용소의 고윳값이 정수이고 대각화되는가. 아니면 즉시 탈락.
3. 무게가 서로 다르고 홀수인가. 그러면 그 무게와 도체의 $S_k(\Gamma_0(N))$ 를 실제로 계산해 후보 고유형식을 찾는다.
4. 몇 개의 소수 $\ell$ 에서 고유형식의 Fourier 계수 $a_\ell$ 과 $\ell$ 의 Frobenius 원소에서 $\rho$ 의 대각합을 대조한다.

[모듈러 기호](modular-symbols.md)로 3 단계의 공간을 계산하므로 절차 전체가 컴퓨터에서 돈다. 추측은 이 절차의 완전성, 곧 후보가 없으면 그런 표현도 없음을 보장한다.

[^1]: J.-M. Fontaine, B. Mazur, *Geometric Galois representations*, Elliptic Curves, Modular Forms, and Fermat's Last Theorem (1995), 41–78. 본문의 조건 1, 2 와 기하적 표현의 정의가 이 논문의 §1 이다. 같은 절이 추측을 제기하면서 어느 경우가 증명되지 않았는지도 밝힌다.

[^2]: M. Kisin, *The Fontaine–Mazur conjecture for GL(2)*, J. Amer. Math. Soc. **22** (2009), 641–690. M. Emerton, *Local-global compatibility in the p-adic Langlands programme for GL(2)* (preprint, 2011). 잔여표현 쪽 입력인 Serre 추측은 C. Khare, J.-P. Wintenberger, *Serre's modularity conjecture I, II*, Invent. Math. **178** (2009).

# 연관 문서

## 선수지식

- [p 진 Hodge 이론](p-adic-hodge-theory.md)
- [모듈러 곡선](modular-curves.md)

## 더 알아보기

- [Galois 표현의 변형환](deformation-rings.md)

#number_theory #field_theory #theorem
