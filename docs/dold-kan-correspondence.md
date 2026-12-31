# Dold–Kan 대응

# 개요

**Dold–Kan 대응(Dold–Kan correspondence)** 은 단체 아벨군의 범주와 차수가 $0$ 이상인 [사슬 복합체](chain-complexes.md)의 범주가 동치라는 정리다[^1]. 단체 아벨군은 차수마다 아벨군과 면 사상, 퇴화 사상을 가진 자료이고, 그 [Kan 복합체](kan-complexes.md)로서의 단체 호모토피군은 뿔의 채움으로 정의되어 직접 계산하기 어렵다. Dold–Kan 대응은 단체 아벨군을 정규화 사슬 복합체로 바꾸고, 단체 호모토피군을 그 복합체의 호몰로지로 계산하게 한다[^2]. 거꾸로 사슬 복합체 하나를 주면 그것을 정규화 복합체로 갖는 단체 아벨군을 만들 수 있고, 아벨군 하나를 차수 $n$ 에 둔 복합체에서 Eilenberg–MacLane 공간의 단체 판이 나온다.

# 직관

모든 $A_n$ 이 같은 아벨군 $A$ 이고 면 사상과 퇴화 사상이 모두 항등사상인 단체 아벨군을 보자. 이것은 한 점에 $A$ 를 얹은 것과 같아야 하므로, 단체 호모토피군은 $\pi_0=A$ 이고 나머지가 $0$ 이어야 한다.

면 사상의 교대합 $\partial=\sum_{i=0}^{n}(-1)^id_i$ 로 만든 사슬 복합체 $A\leftarrow A\leftarrow A\leftarrow\cdots$ 는 차수 $n$ 에서 $\partial$ 가 $1-1+\cdots\pm 1$, 곧 $n$ 이 짝수이면 항등사상이고 홀수이면 $0$ 이다. 그래서 복합체는 $A\xleftarrow{0}A\xleftarrow{\mathrm{id}}A\xleftarrow{0}A\leftarrow\cdots$ 이고 호몰로지는 차수 $0$ 에서 $A$, 나머지에서 $0$ 이다. 답은 맞지만 복합체가 쓸모없이 크다.

차수 $n\ge 1$ 의 원소 가운데 $d_1,\dots,d_n$ 이 모두 $0$ 으로 보내는 것만 남기면, $d_1$ 이 항등사상이므로 $0$ 만 남는다. 남는 것은 차수 $0$ 의 $A$ 하나이고, 이 작은 복합체가 바로 답 $\pi_0=A$ 를 보여 준다. 퇴화 단체에서 오는 쓸모없는 부분을 이렇게 걷어 낸 것이 정규화 사슬 복합체이고, Dold–Kan 대응은 이 정규화가 정보를 하나도 잃지 않는다고 말한다.

# 정의

## 단체 아벨군

함자 $A\colon\Delta^{\mathrm{op}}\to\mathbf{Ab}$ 를 **단체 아벨군(simplicial abelian group)** 이라 한다. [단순 집합](simplicial-sets.md)처럼 차수마다 아벨군 $A_n$ 이 있고, 면 사상 $d_i\colon A_n\to A_{n-1}$ 과 퇴화 사상 $s_i\colon A_n\to A_{n+1}$ 이 군 준동형이며 단체 항등식을 만족한다. 직관 절의 상수 단체 아벨군이 한 예다.

## Moore 복합체와 정규화

$A_n$ 을 차수 $n$ 에 두고 경계를 면 사상의 교대합으로 둔 사슬 복합체를 **Moore 복합체(Moore complex)** $C_\ast(A)$ 라 한다. 단체 항등식 $d_id_j=d_{j-1}d_i$ $(i\lt j)$ 로 $\partial\partial=0$ 이다.

$A_n$ 의 원소 가운데 $1\le i\le n$ 인 모든 면 사상이 $0$ 으로 보내는 것들을 모은 부분군을 $\tilde N_n(A)$ 라 하고, 경계를 $d_0$ 으로 둔다[^1].

$$
\tilde N_n(A)=\bigcap_{i=1}^{n}\ker\bigl(d_i\colon A_n\to A_{n-1}\bigr),\qquad \partial=d_0
$$

이것을 **정규화 Moore 복합체(normalized Moore complex)** 라 한다. $x\in\tilde N_n(A)$ 이고 $1\le i\le n-1$ 이면 단체 항등식으로 $d_id_0x=d_0d_{i+1}x=0$ 이어서 $d_0x\in\tilde N_{n-1}(A)$ 이고, $d_0d_0x=d_0d_1x=0$ 이어서 $\partial\partial=0$ 이다. 핵을 $d_0,\dots,d_{n-1}$ 로 잡고 경계를 $(-1)^nd_n$ 으로 두는 관례도 쓰인다[^2].

직관 절의 상수 단체 아벨군에서는 $n\ge 1$ 일 때 $d_1=\mathrm{id}$ 이므로 $\tilde N_n(A)=0$ 이고, $\tilde N_0(A)=A$ 다.

## 역함자

사슬 복합체 $C$ 에 대해 단체 아벨군 $\Gamma(C)$ 를 차수마다 다음 직합으로 둔다[^2].

$$
\Gamma(C)\_n=\bigoplus_{\sigma\colon\lbrack n\rbrack\twoheadrightarrow\lbrack k\rbrack}C_k
$$

합은 $\lbrack n\rbrack=\lbrace 0,\dots,n\rbrace$ 에서 $\lbrack k\rbrack$ 로 가는 순서를 보존하는 전사 전체에 걸친다. 순서 보존 사상 $\theta\colon\lbrack m\rbrack\to\lbrack n\rbrack$ 의 작용은 합성 $\sigma\theta$ 를 전사 $\lbrack m\rbrack\twoheadrightarrow\lbrack s\rbrack$ 와 단사 $\lbrack s\rbrack\hookrightarrow\lbrack k\rbrack$ 로 분해해, 그 단사가 주는 사상 $C_k\to C_s$ 로 정한다[^2].

$C$ 가 차수 $1$ 에만 아벨군 $A$ 를 가지면, $\lbrack n\rbrack$ 에서 $\lbrack 1\rbrack$ 로 가는 순서 보존 전사는 $0,\dots,j-1$ 을 $0$ 으로, 나머지를 $1$ 로 보내는 것들($1\le j\le n$)이므로 $n$ 개다. 그래서 $\Gamma(C)\_0=0$, $\Gamma(C)\_1=A$, $\Gamma(C)\_2=A^2$ 이고 일반적으로 $\Gamma(C)\_n=A^n$ 이다.

# 성질

## 동치

정규화 Moore 복합체 함자 $N\colon\mathbf{sAb}\to\mathrm{Ch}(\mathbb Z)\_{\ge 0}$ 는 범주의 동치다[^1]. 역함자는 $\Gamma$ 다[^2]. 이 대응에서 사슬 호모토피와 단체 호모토피가 서로 대응한다[^3].

## 호모토피군과 호몰로지

단체 아벨군 $A$ 의 단체 호모토피군은 정규화 복합체의 호몰로지와 같고, Moore 복합체의 호몰로지와도 같다[^2].

$$
\pi_n(A)\cong H_n(NA)\cong H_n\bigl(C_\ast(A)\bigr)
$$

직관 절의 계산은 이 식의 한 예다. 상수 단체 아벨군의 정규화 복합체는 차수 $0$ 의 $A$ 뿐이고, Moore 복합체는 크지만 호몰로지는 같다.

## Moore 복합체의 분해

퇴화 사상의 상들이 생성하는 부분복합체를 $D_\ast(A)$ 라 하면, Moore 복합체는 정규화 복합체와 퇴화 부분의 직합으로 갈라진다[^1].

$$
C_\ast(A)\cong\tilde N_\ast(A)\oplus D_\ast(A)
$$

그래서 정규화 복합체는 Moore 복합체를 퇴화 부분으로 나눈 몫과도 동형이다[^1]. 단순 집합의 호몰로지를 비퇴화 단체만으로 계산할 수 있는 이유가 이 분해다.

# 활용

- [Eilenberg–MacLane 공간](eilenberg-maclane-spaces.md): 아벨군 $G$ 를 차수 $n$ 에만 둔 복합체 $G\lbrack n\rbrack$ 에 $\Gamma$ 를 쓰면, 호모토피군이 $\pi_n\cong G$ 하나뿐인 단체 아벨군이 나온다. 이것이 $K(G,n)$ 의 단체 판이다[^2]. 정의 절에서 계산한 $\Gamma$ 는 $n=1$ 인 경우다.
- 단체 아벨군은 Kan 복합체이므로, Dold–Kan 대응은 사슬 복합체의 호몰로지 계산을 공간의 호모토피 이론으로 옮기는 다리가 된다. [호모토피군](homotopy-groups.md)을 다루는 질문을 사슬 복합체의 호몰로지에 관한 질문으로 바꿔 풀 수 있다.
- 일반화: 같은 대응이 아벨군 대신 임의의 [아벨 범주](abelian-categories.md)에서, 더 나아가 모든 수축이 직합에서 오는 가법 범주에서 성립하고, 무한 범주판도 있다[^4].
- 이름의 유래: Kan 은 1958년 논문에서 이 대응을 다뤘고[^5], Dold 의 같은 해 논문은 가군의 범주에서 이 대응을 다룬다[^4].

[^1]: Kerodon, 정리 2.5.6.1, 구성 2.5.6.15, 명제 2.5.6.17, https://kerodon.net/tag/00QQ
[^2]: Caleb Ji, "Dold-Kan and simplicial homotopy", https://math.columbia.edu/~calebji/Dold_Kan_and_simplicial_homotopy.pdf
[^3]: Wikipedia, "Dold–Kan correspondence", https://en.wikipedia.org/wiki/Dold%E2%80%93Kan_correspondence
[^4]: nLab, "Dold-Kan correspondence", https://ncatlab.org/nlab/show/Dold-Kan+correspondence
[^5]: D. M. Kan, "Functors involving c.s.s complexes", Transactions of the American Mathematical Society 87 (1958), 330–346.

# 연관 문서

## 선수지식

- [Kan 복합체](kan-complexes.md)
- [사슬 복합체](chain-complexes.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebraic_topology #category_theory #algebra
