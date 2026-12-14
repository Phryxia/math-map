# 기본 보조정리

# 개요

**기본 보조정리(fundamental lemma)** 는 환원군 $G$ 의 $\kappa$ 궤도적분과 내시군(endoscopic group) $H$ 의 안정 궤도적분이 전이 인자를 곱하면 같다는 진술이다. 두 군의 자기동형 표현을 비교하려고 [Selberg 대각합 공식](selberg-trace-formula.md)을 두 군에 나란히 쓰면, 스펙트럼 쪽은 직접 비교할 수 없어 기하 쪽의 궤도적분을 하나씩 맞춰야 한다. $\mathrm{SL_2}(\mathbb Q_p)$ 에서는 [복소수](complex-numbers.md) 위에서 켤레인 두 원소가 $\mathbb Q_p$ 위에서는 켤레가 아니어서, 궤도적분이 여러 조각으로 갈라진다. 기본 보조정리는 그 조각들에 부호를 달아 더한 값이 더 작은 군 $H$ 의 궤도적분과 같음을 보여 두 공식의 비교를 완결한다.

# 직관

Selberg 대각합 공식은 $\mathrm{SL_2}(\mathbb Z)\backslash\mathbb H$ 의 Laplace 스펙트럼을 닫힌 측지선으로 바꿔 놓았다. 왼쪽이 해석(스펙트럼), 오른쪽이 기하였다. Arthur 가 이것을 임의의 환원군 $G$ 와 아델 상 $G(\mathbb Q)\backslash G(\mathbb A)$ 로 올린 것이 Arthur–Selberg 대각합 공식(Arthur–Selberg trace formula)이고, 모양은 같다. 왼변이 스펙트럼 쪽, 오른변이 기하 쪽이다.

$$
\sum_\pi m(\pi)\thinspace\mathrm{tr}\thinspace\pi(f)=\sum_{\lbrace\gamma\rbrace}\mathrm{vol}(\gamma)\thinspace\mathrm{O_\gamma}(f)
$$

왼변의 $m(\pi)$ 는 자기동형 표현 $\pi$ 의 중복도이고, 오른변의 $\mathrm{vol}(\gamma)$ 는 $\gamma$ 의 중심화군에서 나오는 부피다. 닫힌 [측지선](geodesics.md)의 자리에 궤도적분(orbital integral) $\mathrm{O_\gamma}(f)$ 가 온다. 곡면에서 닫힌 측지선이 [켤레류](conjugacy-classes.md)에 대응했듯이 궤도적분도 켤레류마다 하나씩 있다.

이 공식이 쓰이는 방식은 두 군에 대해 나란히 써 놓고 비교하는 것이다. 군 $H$ 의 자기동형 표현이 $G$ 의 것으로 올라간다는 함수성 명제를 증명하고 싶다면, 스펙트럼 쪽은 직접 비교할 방법이 없으므로 기하 쪽을 비교한다. $H$ 의 궤도적분과 $G$ 의 궤도적분이 짝이 맞으면 스펙트럼 쪽 등식이 따라 나온다.

$G$ 의 켤레류는 [대수적 폐포](algebraic-closure.md) 위에서 보는 것과 바닥체 위에서 보는 것이 다르다. 폐포에서 하나였던 켤레류가 바닥체 위에서는 여러 조각으로 갈라진다. 갈라진 조각들을 그냥 더한 것(안정 궤도적분)은 잘 다뤄지지만, 조각마다 부호를 달아 더한 것($\kappa$ 궤도적분)은 $G$ 안에서 해석되지 않는다. Langlands 는 그 $\kappa$ 궤도적분이 더 작은 군, 곧 내시군 $H$ 의 안정 궤도적분과 같아 보인다는 것을 발견했다.

$$
\mathrm{O}^\kappa_\gamma(f)\thickspace\stackrel?=\thickspace\Delta(\gamma_H,\gamma)\thickspace\mathrm{SO_{\gamma_H}}(f^H)
$$

$p\equiv3\pmod 4$ 라 하고 $\mathrm{SL_2}(\mathbb Q_p)$ 의 두 원소를 본다.

$$
\begin{aligned}
\gamma&=\begin{pmatrix}0&-1\cr 1&0\end{pmatrix}\cr
\gamma'&=\begin{pmatrix}0&-p\cr p^{-1}&0\end{pmatrix}
\end{aligned}
$$

특성다항식이 둘 다 $x^2+1$ 이고 정칙 반단순이므로 $\overline{\mathbb Q_p}$ 위에서 켤레다. $h=\mathrm{diag}(p,1)$ 이 $h\gamma h^{-1}=\gamma'$ 을 준다. $\gamma$ 를 $\gamma'$ 로 보내는 $h$ 는 $\gamma$ 의 중심화군을 곱한 만큼 달라지므로 $\det h$ 는 $E=\mathbb Q_p(i)$ 의 노름군 $N(E^\times)$ 의 잉여류로만 정해진다.

$p\equiv3\pmod 4$ 이면 $E$ 가 비분기 이차 확대이고 $N(E^\times)$ 가 부치 짝수인 원소 전체이므로 $\det h=p$ 는 그 안에 없다. $\mathrm{SL_2}(\mathbb Q_p)$ 안에는 $\gamma$ 를 $\gamma'$ 로 보내는 원소가 없다.

궤도적분 $\mathrm{O_\gamma}(\mathbf 1_K)$ 는 $\mathrm{SL_2}(\mathbb Q_p)$ 켤레류마다 따로 계산되므로 값이 둘 나온다. 두 값의 합은 $\overline{\mathbb Q_p}$ 위의 켤레류 하나에 붙은 양이고 대각합 공식에서 그대로 쓸 수 있다. 차 $\mathrm{O_\gamma}-\mathrm{O_{\gamma'}}$ 는 $\mathrm{SL_2}$ 의 어떤 켤레류에도 대응하지 않는다. 이 차와 같아지는 것이 중심화군 $T=Z_{\mathrm{SL_2}}(\gamma)$ 자신의 안정 궤도적분이고, 그 토러스가 $\mathrm{SL_2}$ 의 내시군이다.

# 정의

## 궤도적분

$F$ 를 국소체, $G$ 를 $F$ 위의 환원군, $f\in C_c^\infty(G(F))$ 라 하자. 정칙 반단순 $\gamma$ 에 대해 $T=Z_G(\gamma)$ 를 두고

$$
\mathrm{O_\gamma}(f)=\int_{T(F)\backslash G(F)}f(x^{-1}\gamma x)\thinspace dx
$$

를 **궤도적분(orbital integral)** 이라 한다. 대각합 공식의 기하 쪽에 나타나는 양이 이것이다. $K$ 가 극대 콤팩트 부분군이고 $f=\mathbf 1_K$ 이면 적분은 $x^{-1}\gamma x\in K$ 인 잉여류 $T(F)x$ 들의 측도다. 직관 절의 $\gamma$ 와 $\gamma'$ 에 대해 $\mathrm{O_\gamma}(\mathbf 1_K)$ 와 $\mathrm{O_{\gamma'}}(\mathbf 1_K)$ 는 서로 다른 두 켤레류의 궤도적분이다.

## 안정 켤레류

$\gamma,\gamma'\in G(F)$ 가 $\bar F$ 위에서 켤레이면 둘을 **안정 켤레(stably conjugate)** 라 한다. 곧 $g\gamma g^{-1}=\gamma'$ 인 $g\in G(\bar F)$ 가 있되 $g$ 가 $F$ 위에 있을 필요는 없다.

$\sigma\in\mathrm{Gal}(\bar F/F)$ 에 대해 $g^{-1}\sigma(g)$ 는 중심화군 $T=Z_G(\gamma)$ 안에 있고, 이 대응이 [Galois 코호몰로지](galois-cohomology.md)의 코사이클(cocycle)을 준다. 하나의 안정 켤레류에 든 $G(F)$ 켤레류들이 유한 아벨군

$$
\mathfrak D=\ker\bigl(H^1(F,T)\to H^1(F,G)\bigr)
$$

으로 매겨진다. $H^1(F,T)$ 가 자명하면 안정 켤레류와 $G(F)$ 켤레류가 같다. 직관 절의 $\mathrm{SL_2}$ 에서 $T$ 는 $E=\mathbb Q_p(i)$ 의 노름 $1$ 원소의 토러스이고 $\mathfrak D\cong\mathbb Q_p^\times/N(E^\times)\cong\mathbb Z/2$ 이다. 두 원소가 $\gamma$ 와 $\gamma'$ 의 켤레류다.

## 내시군

$\mathfrak D$ 위의 함수는 지표로 분해된다. 지표 $\kappa$ 를 쌍대군 쪽에서 읽으면 $\widehat T\subset\widehat G$ 의 반단순 원소 하나가 되고, 그 중심화군의 연결 성분이 다시 어떤 복소 환원군의 쌍대군이다. 그 군 $H$ 를 **내시군(endoscopic group)** 이라 한다.

$$
\kappa\in\widehat T\ \leadsto\ \widehat H=Z_{\widehat G}(\kappa)^\circ\ \leadsto\ H
$$

$H$ 는 $G$ 의 부분군이 아니다. 계수(rank)는 $G$ 와 같고 차원은 작거나 같다. $\mathrm{SL_2}$ 에서 $\mathfrak D\cong\mathbb Z/2$ 의 자명하지 않은 지표 $\kappa$ 가 주는 내시군은 토러스 $T$ 이고, $\mathrm{SO_{2n+1}}$ 의 내시군이 $a+b=n$ 인 $\mathrm{SO_{2a+1}}\times\mathrm{SO_{2b+1}}$ 꼴이다. 쌍대군 준동형 $\eta:\widehat H\to\widehat G$ 까지 묶은 $(H,\kappa,\eta)$ 를 **내시 자료(endoscopic datum)** 라 한다.

## 안정 궤도적분과 κ 궤도적분

$\gamma$ 의 안정 켤레류에 든 $G(F)$ 켤레류 대표들을 $\gamma_1,\dots,\gamma_r$ 이라 하고, 각각에 $\mathfrak D$ 의 원소 $\mathrm{inv}(\gamma,\gamma_i)$ 를 대응시킨다. $e(\gamma_i)$ 는 측도를 맞추는 인자다. **안정 궤도적분(stable orbital integral)** 은 조각들의 궤도적분에 $e(\gamma_i)$ 를 곱해 더한 값이다.

$$
\mathrm{SO_\gamma}(f)=\sum_{i=1}^re(\gamma_i)\thinspace\mathrm{O_{\gamma_i}}(f)
$$

$\mathfrak D$ 의 지표 $\kappa$ 에 대한 **$\kappa$ 궤도적분($\kappa$-orbital integral)** 은 각 항에 $\kappa$ 의 값을 부호로 더 곱한 값이다.

$$
\mathrm{O}^\kappa_\gamma(f)=\sum_{i=1}^r\kappa\bigl(\mathrm{inv}(\gamma,\gamma_i)\bigr)\thinspace e(\gamma_i)\thinspace\mathrm{O_{\gamma_i}}(f)
$$

$\kappa=1$ 이면 뒤의 것이 앞의 것과 같다.

$\mathrm{SL_2}$ 의 예에서 $e=1$ 이고 $\kappa$ 가 자명하지 않으면 $\mathrm{SO_\gamma}=\mathrm{O_\gamma}+\mathrm{O_{\gamma'}}$, $\mathrm{O}^\kappa_\gamma=\mathrm{O_\gamma}-\mathrm{O_{\gamma'}}$ 다. 대각합 공식의 기하 쪽을 안정 궤도적분만으로 다시 쓰는 것을 **안정화(stabilization)** 라 한다.

## Hecke 대수의 전이

비분기 상황에서 $\mathcal H(G,K)=C_c^\infty(K\backslash G(F)/K)$ 이고 [Satake 동형](satake-isomorphism.md)이 이것을 $R(\widehat G)$ 와 동일시한다. 내시 자료가 주는 쌍대군 준동형 $\eta:\widehat H\to\widehat G$ 는 표현의 제한 $R(\widehat G)\to R(\widehat H)$ 를 준다. 이 제한을 Satake 동형 사이에 끼운 합성을 **전이(transfer)** $b$ 라 한다.

$$
b:\mathcal H(G,K)\xrightarrow{\ \mathcal S\ }R(\widehat G)\xrightarrow{\ \eta^\ast\ }R(\widehat H)\xrightarrow{\ \mathcal S^{-1}\ }\mathcal H(H,K_H)
$$

$f^H:=b(f)$ 로 쓴다. $b$ 는 쌍대군 쪽에서만 정의되고, $G(F)$ 위의 함수와 $H(F)$ 위의 함수를 잇는 적분 공식으로 주어지지 않는다.

## 진술

$G$ 가 비분기이고 $(H,\kappa,\eta)$ 가 비분기 내시 자료라 하자. $G$ 의 정칙 반단순 $\gamma$ 와 그에 대응하는 $H$ 의 $\gamma_H$ 에 대해 다음이 성립한다는 것이 기본 보조정리다.

$$
\Delta(\gamma_H,\gamma)\thinspace\mathrm{SO_{\gamma_H}}(\mathbf 1_{K_H})=\mathrm{O}^\kappa_\gamma(\mathbf 1_K)
$$

$\Delta(\gamma_H,\gamma)$ 는 Langlands–Shelstad 의 전이 인자(transfer factor)로, 부호와 정규화를 맞추는 명시적인 양이다. Langlands 와 Shelstad 가 추측으로 내놓았고, Ngô Bảo Châu 가 2008 년에 [Hitchin 올뭉치](hitchin-fibration.md)의 기하로 증명해 2010 년 Fields 메달을 받았다.

$\mathbf 1_K$ 자리에 임의의 $f\in\mathcal H(G,K)$ 를, $\mathbf 1_{K_H}$ 자리에 $f^H=b(f)$ 를 넣은 판도 성립한다. 단위원에 대한 판에서 이 판이 따라 나온다는 것을 Hales 가 보였다.

# 성질

## Waldspurger 의 환원

진술의 양쪽은 유한합이고 각 항은 격자의 개수를 센 값이다. 그 개수가 $G$ 의 종류와 $\gamma$ 의 위치에 따라 바뀌고, 일반적인 $G$ 에 대해 직접 세는 방법이 없었다. $\mathrm{SL_2}$ 와 $\mathrm{SL_3}$ 과 $\mathrm{U}(3)$ 은 손으로 확인되었지만 그 계산이 일반화되지 않았다.

Waldspurger 가 문제를 두 번 옮겼다. 군의 진술을 [Lie 대수](lie-algebras.md)의 진술로 바꿨고, 표수 $0$ 의 국소체에서 양의 표수의 국소체로 옮겼다. 옮겨진 형태는 등표수 국소체 $\mathbb F_q((t))$ 위의 Lie 대수 진술이고, 거기서는 기하를 쓸 수 있다. Arthur 의 대각합 공식에 함께 필요한 가중 판(weighted fundamental lemma)은 Chaudouard 와 Laumon 이 같은 기하로 증명했다.

## Ngô 의 증명

등표수 $F=\mathbb F_q((t))$ 에서 $\gamma$ 가 타원형이면 궤도적분 $\mathrm{O_\gamma}(\mathbf 1_K)$ 는 아핀 Grassmann 다양체(affine Grassmannian)의 점 가운데 $\gamma$ 가 보존하는 격자들을 세는 값이다. 아핀 Grassmann 다양체는 [Grassmann 다양체](grassmannian.md)를 무한차원으로 늘린 공간이고, $\gamma$ 가 보존하는 격자들이 이루는 부분다양체를 **아핀 Springer 올(affine Springer fiber)** $\mathcal X_\gamma$ 라 한다. 궤도적분은 $\mathcal X_\gamma$ 의 $\mathbb F_q$ 점의 개수와 같다.

그러면 두 다양체의 점 개수를 비교하면 되고, 점 개수는 Lefschetz 대각합 공식으로 [코호몰로지](cohomology.md)에서 계산된다. 그런데 아핀 Springer 올은 국소적이고 특이해서 직접 다루기 어렵다. Ngô 의 방법은 이 국소 대상들을 대역적으로 묶는다.

곡선 $X/\mathbb F_q$ 위의 Hitchin 올뭉치를 쓴다. 점은 [벡터다발](vector-bundles.md)과 그 위의 Higgs 장 $(E,\phi)$ 이고, Hitchin 사상은 $\phi$ 의 특성다항식을 취한다.

$$
h:\mathcal M\longrightarrow\mathcal A
$$

$\mathcal A$ 의 한 점 $a$ 위의 올 $h^{-1}(a)$ 는 Picard 스택의 작용까지 고려하면 각 점에서의 아핀 Springer 올들의 곱으로 분해된다(Ngô 의 곱 공식). Hitchin 사상의 올 하나가 여러 점의 궤도적분을 한꺼번에 담는다. $\mathcal M$ 이 매끄럽고 $h$ 가 적절히 좋으면 Deligne 의 순수성 정리와 분해 정리를 쓸 수 있다.

Ngô 의 지지 정리(support theorem)는 $Rh_\ast\mathbb Q_\ell$ 의 분해에 나타나는 단순 성분들의 지지가 예상보다 훨씬 크다는 것, 곧 작은 닫힌 부분다양체에 국한된 성분이 없다는 진술이다. 이 정리에 따라 $\mathcal A$ 의 일반점에서 확인한 등식이 모든 점으로 퍼진다. 일반점에서는 스펙트럼 곡선이 매끄럽고 올이 Abel 다양체의 torsor 여서 등식을 직접 확인할 수 있다.

$\kappa$ 는 다음과 같이 나타난다. Hitchin 올에는 대칭을 주는 Picard 스택이 작용하고, 올의 코호몰로지가 그 작용의 지표 $\kappa$ 에 따라 분해된다.

$$
H^\ast(h^{-1}(a))=\bigoplus_\kappa H^\ast_\kappa(h^{-1}(a))
$$

$\kappa=1$ 부분이 안정 궤도적분이고, $\kappa\neq1$ 부분이 $\kappa$ 궤도적분이다. 그리고 $\kappa$ 성분이 내시군 $H$ 의 Hitchin 올뭉치의 안정 부분과 동일시된다. 기본 보조정리는 이 동일시로 증명된다.

# 활용

## 대각합 공식의 안정화

기본 보조정리가 있으면 $G$ 의 대각합 공식을 내시군들의 안정 대각합 공식의 합으로 쓸 수 있다.

$$
T_G=\sum_{H}\iota(G,H)\thinspace ST_H
$$

합은 $G$ 의 내시군들에 걸친다. $G$ 자신도 그 목록에 있고($\kappa=1$ 인 항이다), 나머지가 더 작은 군이므로 군의 크기에 대한 귀납을 쓸 수 있다. Arthur 의 고전군 분류가 이 식을 사용한다.

## Arthur 의 고전군 분류

Arthur 가 2013 년에 안정화를 써서 다음을 증명했다. 준분열 고전군 $\mathrm{SO_n}$, $\mathrm{Sp_{2n}}$ 의 이산 자기동형 표현이 $\mathrm{GL_N}$ 의 자기쌍대 첨점 표현들의 자료로 매개된다. 고전군의 표현론이 $\mathrm{GL_N}$ 의 표현론으로 환원된다. 중복도 공식까지 명시적으로 나오고, 국소 성분의 구조(Arthur 매개변수의 성분군의 지표로 매겨지는 꾸러미)도 함께 결정된다.

## Shimura 다양체의 zeta 함수

Kottwitz 의 계획은 [Shimura 다양체](shimura-varieties.md)의 Hasse–Weil zeta 함수를 자기동형 $L$ 함수로 표현하는 것이었다. [유한체](finite-fields.md) 위의 점 개수를 [Lefschetz 대각합 공식](lefschetz-fixed-point.md)으로 세면 궤도적분의 합이 나오고, 그것을 안정화해야 자기동형 쪽으로 옮겨진다. 그 안정화가 기본 보조정리에 걸려 있었다. 보조정리가 증명되면서 여러 경우에 이 계획이 완결되었다.

## 다른 결과들

- [Sato–Tate 추측](sato-tate.md). 대칭 거듭제곱 $L$ 함수의 potential 자기동형성 증명이 유니터리 군의 대각합 공식을 거쳐 가고, 그 사슬에 안정화가 들어 있다.
- 국소 Langlands 대응(local Langlands correspondence). 고전군에 대한 국소 대응이 Arthur 의 대역 결과에서 국소화로 얻어진다.
- 상대 대각합 공식(relative trace formula). 주기 적분과 $L$ 값을 잇는 계열(Gan–Gross–Prasad 등)에서도 같은 구조의 기본 보조정리가 필요하다.

# 연관 문서

## 선수지식

- [Satake 동형](satake-isomorphism.md)
- [Selberg 대각합 공식](selberg-trace-formula.md)

## 더 알아보기

- [Gan–Gross–Prasad 추측](gan-gross-prasad.md)
- [Arthur 매개변수](arthur-parameters.md)

#number_theory #group_theory #algebra #theorem
