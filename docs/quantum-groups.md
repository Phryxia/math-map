# 양자군

# 개요

**양자군(quantum group)** 은 [Lie 대수](lie-algebras.md)의 곱셈 규칙에 매개변수 $q$ 를 넣어 변형한 대수이고, $q=1$ 이면 원래 규칙이 된다. 두 대상을 텐서곱으로 묶고 순서를 바꿀 때 보통은 두 성분을 그대로 맞바꾸지만, 매듭의 꼬임을 셀 때는 한 가닥을 다른 가닥의 위로 넘기는지 아래로 넘기는지를 구별해야 한다. 양자군은 이 맞바꿈을 $q$ 에 의존하는 [행렬](matrices.md) $R$ 로 바꾸고, 그 행렬로 매듭과 땋임의 불변량을 계산한다.

# 직관

땋임군의 표현을 선형대수로 만들려 한다. 가닥 $n$ 개의 [땋임군](braid-groups.md)은 생성원 $\sigma_1,\dots,\sigma_{n-1}$ 과 다음 관계로 주어진다.

$$
\sigma_i\sigma_{i+1}\sigma_i=\sigma_{i+1}\sigma_i\sigma_{i+1}
$$

그러므로 벡터공간 $V$ 의 텐서거듭제곱 $V^{\otimes n}$ 에서 이 관계를 만족하는 가역사상을 찾으면 된다.

$\mathfrak{sl}(2)$ 의 표현 $V$ 를 잡고 $\sigma(v\otimes w)=w\otimes v$ 를 쓴다. 이 사상은 $\mathfrak{sl}(2)$ 의 작용과 교환하고 위 관계도 만족하므로 표현이 하나 나온다. 그런데 $\sigma^2=\mathrm{id}$ 이므로 꼬는 것과 반대로 꼬는 것이 같아지고, 표현이 땋임군을 거쳐 [대칭군](symmetric-groups.md)의 표현으로 떨어진다. 땋임의 방향과 횟수는 상에서 사라진다.

$\sigma^2\neq\mathrm{id}$ 인 사상을 얻으려면 교환 사상 대신 다른 것을 써야 하고, 그것이 표현의 작용과 교환하려면 작용하는 대수를 바꿔야 한다. [보편포락대수](universal-enveloping-algebra.md) $U(\mathfrak{sl}(2))$ 의 교환관계에 $q$ 를 넣어 변형하면 작용과 교환하는 사상이 성분 교환이 아니라 $R$ 행렬에 성분 교환을 합성한 것이 된다. $V$ 가 2차원일 때 이 사상의 [고윳값](eigenvalues.md)은 $q^{1/2}$ 와 $-q^{-3/2}$ 로 서로 다르다. $q=1$ 에서는 두 고윳값이 $1$ 과 $-1$ 로 돌아가고 그 제곱이 $\mathrm{id}$ 가 된다.

# 정의

## Hopf 대수

체 $k$ 위의 **Hopf 대수(Hopf algebra)** 는 결합대수 $A$ 에 대수준동형 $\Delta:A\to A\otimes A$ 와 $\varepsilon:A\to k$, [선형사상](linear-maps.md) $S:A\to A$ 가 주어지고 아래 두 조건을 만족하는 것이다.

- 쌍대결합법칙 $(\Delta\otimes\mathrm{id})\Delta=(\mathrm{id}\otimes\Delta)\Delta$ 와 쌍대단위법칙.
- 반대합 $S$ 에 대해 $m(S\otimes\mathrm{id})\Delta=\eta\varepsilon=m(\mathrm{id}\otimes S)\Delta$ 이다. $m$ 은 곱이고 $\eta$ 는 단위다.

$\Delta$ 가 두 표현의 [텐서곱](tensor-products.md) 위의 작용을 정하고 $S$ 가 쌍대표현 위의 작용을 정한다. [군환](group-rings.md) $kG$ 는 $\Delta(g)=g\otimes g$, $S(g)=g^{-1}$ 로 Hopf 대수이고, 보편포락대수 $U(\mathfrak g)$ 는 $\Delta(x)=x\otimes 1+1\otimes x$, $S(x)=-x$ 로 Hopf 대수다.

## Uq(sl₂)

$q\in k$ 가 $0$ 도 $\pm1$ 도 아니라 하자. $U_q(\mathfrak{sl}(2))$ 는 생성원 $E,F,K,K^{-1}$ 과 다음 관계로 주어지는 대수다.

$$
\begin{gathered}
KEK^{-1}=q^2E\cr
KFK^{-1}=q^{-2}F\cr
EF-FE=\frac{K-K^{-1}}{q-q^{-1}}
\end{gathered}
$$

Hopf 구조는 $\varepsilon(E)=\varepsilon(F)=0$, $\varepsilon(K)=1$, $S(E)=-K^{-1}E$, $S(F)=-FK$, $S(K)=K^{-1}$ 와 다음 쌍대곱으로 정한다.

$$
\begin{gathered}
\Delta(E)=E\otimes 1+K\otimes E\cr
\Delta(F)=F\otimes K^{-1}+1\otimes F\cr
\Delta(K)=K\otimes K
\end{gathered}
$$

$K=q^H$ 로 보고 $q\to1$ 로 보내면 셋째 관계의 우변이 $H$ 로 가고 $\mathfrak{sl}(2)$ 의 관계 $\lbrack E,F\rbrack=H$ 가 나온다. $\Delta(E)$ 도 $E\otimes1+1\otimes E$ 로 간다.

$k^2$ 위에서 다음 세 행렬을 쓴다.

$$
\begin{gathered}
E=\begin{pmatrix}0&1\cr 0&0\end{pmatrix}\cr
F=\begin{pmatrix}0&0\cr 1&0\end{pmatrix}\cr
K=\begin{pmatrix}q&0\cr 0&q^{-1}\end{pmatrix}
\end{gathered}
$$

그러면 $KEK^{-1}=q^2E$ 이고, $EF-FE$ 와 $(K-K^{-1})/(q-q^{-1})$ 이 모두 $\mathrm{diag}(1,-1)$ 이다. 이것이 직관 절의 2차원 표현 $V$ 다.

## Drinfeld–Jimbo 제시

대칭화 가능 Cartan 행렬 $(a_{ij})$ 가 주어지면 $U_q(\mathfrak g)$ 는 생성원 $E_i,F_i,K_i^{\pm1}$ 과 위와 같은 꼴의 관계, 그리고 $q$ 로 변형한 Serre 관계로 정의된다[^1]. $\Delta$ 는 첨자마다 같은 식이다. $\mathfrak{sl}(2)$ 의 Cartan 행렬 $(2)$ 를 넣으면 위의 $U_q(\mathfrak{sl}(2))$ 가 나온다.

# 성질

## 준삼각성

Hopf 대수 $A$ 가 **준삼각** 이라는 것은 가역원 $R\in A\otimes A$ 가 있어 모든 $a\in A$ 에서 $\Delta^{\mathrm{op}}(a)=R\thinspace\Delta(a)\thinspace R^{-1}$ 이고 다음 두 육각 항등식이 성립한다는 뜻이다.

$$
\begin{gathered}
(\Delta\otimes\mathrm{id})(R)=R_{13}R_{23}\cr
(\mathrm{id}\otimes\Delta)(R)=R_{13}R_{12}
\end{gathered}
$$

$R_{ij}$ 는 $A^{\otimes 3}$ 의 $i,j$ 번째 성분에 $R$ 을 넣은 것이다.

준삼각 Hopf 대수의 $R$ 은 다음 Yang–Baxter 방정식을 만족한다[^1].

$$
R_{12}R_{13}R_{23}=R_{23}R_{13}R_{12}
$$

증명은 두 육각 항등식과 $\Delta^{\mathrm{op}}=R\Delta R^{-1}$ 를 $(\Delta\otimes\mathrm{id})(R)$ 에 함께 적용해 얻는다.

$U_q(\mathfrak g)$ 는 준삼각이다. $R$ 은 유한차원 표현마다 행렬로 실현되고, 형식적 [멱급수](power-series.md) 꼴로는 Cartan 부분에서 오는 인수와 근마다 하나씩 나오는 $q$ 지수함수의 곱이다.

## 표현 범주의 꼬임

$R$ 에 성분 교환을 합성한 $c=\sigma\circ R$ 는 표현 $V,W$ 에 대해 $V\otimes W\to W\otimes V$ 인 사상이고 $U_q(\mathfrak g)$ 의 작용과 교환한다. 준삼각성의 두 육각 항등식이 [모노이드 범주](monoidal-categories.md)의 꼬임 공리가 되므로 유한차원 표현의 범주는 꼬임 모노이드 범주다.

$c_{W,V}c_{V,W}\neq\mathrm{id}$ 이므로 이 꼬임은 대칭이 아니다. $V^{\otimes n}$ 에서 $i$ 번째와 $i+1$ 번째 성분에 $c$ 를 넣은 사상들이 Yang–Baxter 방정식 때문에 땋임군의 관계를 만족하고, 그래서 땋임군의 표현이 하나 나온다.

$\mathfrak{sl}(2)$ 의 2차원 표현에서 이 표현의 지표를 매듭의 사영도형마다 모으면 [Jones 다항식](jones-polynomial.md)이 나온다. 같은 구성을 [모듈러 텐서범주](modular-tensor-categories.md)로 추상화한 것이 [Reshetikhin–Turaev 불변량](reshetikhin-turaev.md)이다.

## q 가 1 의 거듭제곱근인 경우

$q$ 가 1 의 원시 $\ell$ 제곱근이고 $\ell$ 이 홀수이면 $E^{\ell}$ 과 $F^{\ell}$ 이 중심에 들어가고 표현론이 달라진다. 유한차원 표현의 범주는 반단순이 아니지만, 양자 차원이 $0$ 인 대상을 모은 부분을 지워 반단순 몫을 얻는다. 그 몫이 단순대상 유한개를 갖는 모듈러 텐서범주다.

## 결정 기저

$q\to0$ 극한에서 $U_q(\mathfrak g)$ 의 적분형 표현은 [결정 기저](crystal-bases.md)를 하나 고를 수 있고, 생성원의 작용이 그 기저의 원소를 다른 원소 하나로 보내거나 $0$ 으로 보낸다[^2]. 표현의 텐서곱 분해와 무게 중복도가 이 기저 위의 조합 규칙으로 계산된다. 변형하지 않은 $U(\mathfrak g)$ 에는 이런 기저가 없고, $q$ 를 넣은 덕에 생기는 구조다.

# 활용

- [땋임군](braid-groups.md). $R$ 행렬이 땋임군의 유한차원 표현을 주고, 그 표현에서 Jones 다항식과 [HOMFLY](homfly-polynomial.md)(Hoste–Ocneanu–Millett–Freyd–Lickorish–Yetter) 다항식이 나온다.
- [모듈러 텐서범주](modular-tensor-categories.md). $q$ 가 1 의 거듭제곱근일 때 얻는 반단순 몫이 이 범주의 주요 예를 공급한다.
- [아핀 Lie 대수](affine-lie-algebras.md). 레벨 $k$ 의 적분가능 표현이 이루는 융합 범주가 $q=e^{\pi i/(k+h)}$ 에서 양자군의 몫 범주와 동형이다. $h$ 는 쌍대 Coxeter 수다.
- 반복 표현의 교환자 대수. $U_q(\mathfrak{sl}(n))$ 이 $V^{\otimes m}$ 에 작용할 때 그 작용과 교환하는 대수가 A 형 Hecke 대수이고, 이 쌍이 [Schur–Weyl 쌍대성](schur-weyl-duality.md)의 변형이다.

[^1]: V. Chari and A. Pressley, *A Guide to Quantum Groups*, Cambridge University Press, 1994, 6장과 8장.

[^2]: M. Kashiwara, "On crystal bases of the q-analogue of universal enveloping algebras", *Duke Mathematical Journal* 63 (1991), 465–516.

# 연관 문서

## 선수지식

- [보편포락대수](universal-enveloping-algebra.md)
- [모노이드 범주](monoidal-categories.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #category_theory #topology #group_theory
