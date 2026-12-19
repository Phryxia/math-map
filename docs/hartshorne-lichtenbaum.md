# Hartshorne–Lichtenbaum 소멸 정리

# 개요

**Hartshorne–Lichtenbaum 소멸 정리(Hartshorne–Lichtenbaum vanishing theorem)** 는 [국소 코호몰로지](local-cohomology.md) $H^i_I(R)$ 의 최고차 $i=\dim R$ 이 언제 $0$ 인지를 $R/I$ 의 차원으로 판정한다. 국소 코호몰로지는 정의만 보아서는 어느 차수에서 사라지는지 알 수 없다. 2 차원 멱급수환 $R=k\lbrack\lbrack x,y\rbrack\rbrack$ 와 $I=(x)$ 에서 $R/I$ 는 1 차원이고, 정리에 따라 $H^2_I(R)=0$ 이다. 정리는 완비 국소 정역에서 $V(I)$ 가 닫힌점 하나가 아니면 최고차가 늘 $0$ 임을 보인다.

# 직관

$R=k\lbrack\lbrack x,y\rbrack\rbrack$ 은 $2$ 차원 완비 국소 정역이다. $I=\mathfrak m=(x,y)$ 는 생성원이 둘이라 Čech 복합체(Čech complex)가 다음 열처럼 차수 $2$ 까지 간다.

$$
0\to R\to R_x\oplus R_y\to R_{xy}\to0
$$

마지막 항에서 $H^2_{\mathfrak m}(R)=R_{xy}/(R_x+R_y)$ 이고, 이 몫은 $x^{-a}y^{-b}$ $(a,b\ge1)$ 을 기저로 갖는 무한차원 공간이다. $I=(x)$ 로 바꾸면 생성원이 하나여서 복합체가 $0\to R\to R_x\to0$ 으로 짧아지고, $H^1_{(x)}(R)=R_x/R$ 이며 $H^2_{(x)}(R)=0$ 이다. 두 아이디얼은 $\dim R/(x)=1$ 과 $\dim R/\mathfrak m=0$ 으로 갈린다. 정리에 따르면 이 값이 $0$ 일 때만 최고차가 살아남는다.

# 정의

## 산술 랭크

아이디얼 $I\subseteq R$ 의 **산술 랭크(arithmetic rank)** $\mathrm{ara}(I)$ 는 $\sqrt{(a_1,\dots,a_r)}=\sqrt I$ 를 만족하는 원소 $a_1,\dots,a_r\in R$ 가 있는 가장 작은 $r$ 이다. 곧 근기가 $I$ 의 근기와 같아지게 하는 원소의 최소 개수다.

직관 절의 $R=k\lbrack\lbrack x,y\rbrack\rbrack$ 에서 $I=(x^2,xy)$ 는 생성원이 둘이지만 $\sqrt I=(x)=\sqrt{(x)}$ 이므로 $\mathrm{ara}(I)=1$ 이다. Krull 높이 정리(Krull's height theorem)에 따르면 원소 하나가 생성하는 아이디얼을 포함하는 극소 [소 아이디얼](prime-ideals.md)은 높이가 $1$ 이하다. $\mathfrak m$ 은 높이가 $2$ 이므로 원소 하나로는 안 되고 $\mathrm{ara}(\mathfrak m)=2$ 다.

## 코호몰로지 차원

아이디얼 $I$ 의 **코호몰로지 차원(cohomological dimension)** $\mathrm{cd}(I)$ 는 어떤 $R$ 가군 $M$ 에서 $H^i_I(M)\neq0$ 이 되는 가장 큰 $i$ 다.

직관 절의 계산에서 $H^2_{\mathfrak m}(R)\neq0$ 이므로 $\mathrm{cd}(\mathfrak m)=2$ 다. $H^1_{(x)}(R)=R_x/R\neq0$ 이고 성질 절의 상한에서 $\mathrm{cd}((x))\le\mathrm{ara}((x))=1$ 이므로 $\mathrm{cd}((x))=1$ 이다.

# 성질

## Hartshorne–Lichtenbaum 소멸 정리

$(R,\mathfrak m)$ 을 $d$ 차원 국소환, $I\subseteq R$ 를 아이디얼이라 하자. Hartshorne–Lichtenbaum 소멸 정리에 따르면, $H^d_I(R)=0$ 일 필요충분조건은 완비화 $\hat R$ 의 소 아이디얼 가운데 $\dim\hat R/\mathfrak p=d$ 인 것 전부에서 $\dim\hat R/(I\hat R+\mathfrak p)\gt0$ 이라는 것이다[^1]. 이런 $\mathfrak p$ 는 모두 극소 소 아이디얼이다.

$R$ 이 완비 국소 정역이면 극소 소 아이디얼이 $0$ 하나뿐이므로 조건이 $\dim R/I\gt0$ 으로 줄어든다. $I=\mathfrak m$ 에서 $H^d_{\mathfrak m}(R)\neq0$ 이라는 것은 Grothendieck 비소멸 정리(Grothendieck nonvanishing theorem)이고, 이 정리는 나머지 아이디얼에서 최고차가 소멸하는 조건을 준다.

## 두 차원의 상한

$\mathrm{cd}(I)\le\mathrm{ara}(I)$ 이고 $\mathrm{cd}(I)\le\dim R$ 이다.

국소 코호몰로지는 근기만 보므로 $\sqrt I=\sqrt{(a_1,\dots,a_r)}$ 인 원소로 Čech 복합체를 만들 수 있고, 그 복합체는 차수 $r$ 에서 끝나 $i\gt\mathrm{ara}(I)$ 에서 $H^i_I(M)=0$ 이다. 두 번째 부등식은 Grothendieck 소멸 정리(Grothendieck vanishing theorem)다.

## 완비화로 옮긴 판정

국소 코호몰로지는 완비화와 교환하므로 $H^d_I(R)=0$ 과 $H^d_{I\hat R}(\hat R)=0$ 이 같다. 그러나 $R$ 이 정역이어도 $\hat R$ 은 정역이 아닐 수 있고, 그때는 $\dim R/I\gt0$ 만으로 최고차가 소멸하지 않는다. 판정은 $\hat R$ 의 극소 소 아이디얼마다 따로 해야 한다.

## 증명

증명은 완비 국소 정역의 경우로 줄이는 데서 시작한다. 차수 $d$ 는 가장 높은 차수라서 $H^d_I$ 는 오른쪽 완전 함자이고 $H^d_I(M)\cong H^d_I(R)\otimes_RM$ 이다. 이 성질과 완비화의 교환으로 판정이 $\hat R$ 의 소 아이디얼 $\mathfrak p$ 마다 $\hat R/\mathfrak p$ 에서 따지는 문제가 된다[^1].

국소 코호몰로지에는 두 아이디얼 $I$, $J$ 에 대한 다음 [Mayer–Vietoris 완전열](mayer-vietoris.md)도 있어, 이런 차수 비교에 자주 쓴다.

$$
\cdots\to H^i_{I+J}(M)\to H^i_I(M)\oplus H^i_J(M)\to H^i_{I\cap J}(M)\to H^{i+1}_{I+J}(M)\to\cdots
$$

## 최고차 하나만의 정리

정리로 차수 $d$ 만 정해지고 그 아래 차수는 정해지지 않는다. 다음 차수 $d-1$ 에서는 둘째 소멸 정리가 있다. 분리 닫힌 잉여체를 갖는 완비 정칙 국소환에서 $H^{d-1}_I(R)=0$ 일 필요충분조건은 $\dim R/I\ge2$ 이고 $R/I$ 의 닫힌점을 뺀 스펙트럼이 연결이라는 것이다. 표수 $p\gt0$ 에서는 Peskine–Szpiro 가 Frobenius 로, 표수 $0$ 에서는 Ogus 가 [de Rham 코호몰로지](de-rham-cohomology.md)로 이 판정을 얻었다[^2].

# 활용

## 산술 랭크의 결정

$\dim R/I=0$ 이면 정리가 $H^d_I(R)\neq0$ 을 주고, 따라서 $\mathrm{ara}(I)\ge d$ 다. 이때 $I$ 는 $\mathfrak m$ 준소이므로 매개변수계(system of parameters)가 $\mathrm{ara}(I)\le d$ 를 주고, $\mathrm{ara}(I)=d$ 다. 아이디얼을 근기까지만 맞춘다고 해도 생성원을 $d$ 개 아래로 줄일 수 없다.

## 집합론적 완전교차의 판정

아이디얼 $I$ 가 $\mathrm{ara}(I)=\mathrm{ht}\thinspace I$ 를 만족하면 $V(I)$ 를 그 여차원만큼의 방정식으로 자를 수 있다. 국소 코호몰로지의 비소멸이 $\mathrm{ara}$ 의 하한을 주므로, $H^i_I(R)\neq0$ 인 $i$ 가 높이보다 크면 [집합론적 완전교차](set-theoretic-complete-intersection.md)가 아니다.

## 사영 다양체의 연결성

$X\subseteq\mathbb P^n$ 의 아핀뿔에서 국소 코호몰로지의 소멸을 따지면 $X$ 의 연결성이 따라온다. 양의 차원인 집합론적 완전교차가 연결이라는 Hartshorne 의 결과가 그 예다. 차원의 합이 $n$ 보다 큰 두 부분다양체의 교집합이 연결이라는 진술도 같은 계산에서 나온다[^2].

[^1]: R. Hartshorne, *Cohomological dimension of algebraic varieties*, Ann. of Math. **88** (1968), 403–450. 정리 이름에 들어간 Lichtenbaum 의 기여는 이 논문의 서문이 밝힌다. 교과서 서술은 M. Brodmann, R. Sharp, *Local Cohomology*, 2nd ed., Cambridge (2013) 8 장이다.

[^2]: C. Peskine, L. Szpiro, *Dimension projective finie et cohomologie locale*, Publ. Math. Inst. Hautes Études Sci. **42** (1973), 47–119. 표수 0 의 판정은 A. Ogus, *Local cohomological dimension of algebraic varieties*, Ann. of Math. **98** (1973), 327–365. 연결성은 앞 각주의 Hartshorne 논문과 G. Faltings, *Über lokale Kohomologiegruppen hoher Ordnung*, J. Reine Angew. Math. **313** (1980), 43–51.

# 연관 문서

## 선수지식

- [국소 코호몰로지](local-cohomology.md)

## 더 알아보기

- [집합론적 완전교차](set-theoretic-complete-intersection.md)

#ring_theory #algebra #algebraic_topology
